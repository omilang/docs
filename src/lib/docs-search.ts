import type { Element, Root } from "hast";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { docs } from "@/config/docs";
import { getMarkdown } from "./docs-content";

const headingTag = /^h[1-6]$/;
const blockTags = new Set(["p", "li", "pre", "tr"]);
const containerTags = new Set(["blockquote", "ol", "ul", "table", "thead", "tbody"]);

function visitSearchBlocks(parent: Root | Element, visit: (node: Element) => void) {
  for (const child of parent.children) {
    if (child.type !== "element") continue;

    if (headingTag.test(child.tagName) || blockTags.has(child.tagName)) {
      visit(child);
    } else if (containerTags.has(child.tagName)) {
      visitSearchBlocks(child, visit);
    }
  }
}

// The viewer and search index derive matching anchors from Markdown source positions.
export function rehypeSearchAnchors() {
  return (tree: Root) => {
    visitSearchBlocks(tree, (node) => {
      const start = node.position?.start;
      if (start && !node.properties.id) {
        node.properties.id = `doc-match-${start.line}-${start.column}`;
      }
    });
  };
}

function textContent(node: Element): string {
  const text = node.children.map((child) => {
    if (child.type === "text") return child.value;
    if (child.type !== "element") return "";
    if (child.tagName === "br") return " ";
    return textContent(child);
  });
  return text.join(node.tagName === "tr" ? " · " : "");
}

type SearchEntry = {
  page: string;
  heading: string;
  href: string;
  sectionHref: string;
  body: string;
};

function buildSearchIndex() {
  const parser = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeSearchAnchors);

  return docs.flatMap(({ title, path, file }) => {
    const markdown = getMarkdown(file);
    if (!markdown) return [];

    const entries: SearchEntry[] = [{ page: title, heading: title, href: path, sectionHref: path, body: "" }];
    let heading: string = title;
    let sectionHref: string = path;

    visitSearchBlocks(parser.runSync(parser.parse(markdown)), (node) => {
      if (node.tagName === "pre" && node.children.some((child) =>
        child.type === "element" && child.properties.className?.includes("language-mermaid"))) return;

      const id = node.properties.id;
      const text = textContent(node).replace(/\s+/g, " ").trim();
      if (typeof id !== "string" || !text) return;

      const href = `${path}#${encodeURIComponent(id)}`;
      if (headingTag.test(node.tagName)) {
        heading = text;
        // Keep the page title and its first heading together in the results.
        sectionHref = entries.length === 1 ? path : href;
        entries.push({ page: title, heading, href, sectionHref, body: "" });
      } else {
        entries.push({ page: title, heading, href, sectionHref, body: text });
      }
    });

    return entries;
  });
}

let searchIndex: SearchEntry[] | undefined;

export function searchTerms(query: string) {
  return [...new Set(query.toLowerCase().trim().split(/\s+/))].filter(Boolean);
}

export function searchDocs(terms: string[]) {
  if (!terms.length) return [];

  const phrase = terms.join(" ");
  searchIndex ??= buildSearchIndex();
  const matches = searchIndex.flatMap((entry) => {
    const heading = entry.heading.toLowerCase();
    const body = entry.body.toLowerCase();
    const page = entry.page.toLowerCase();
    if (!terms.every((term) => heading.includes(term) || body.includes(term) || page.includes(term))) {
      return [];
    }

    const headingMatches = terms.filter((term) => heading.includes(term)).length;
    const bodyMatches = terms.filter((term) => body.includes(term)).length;
    if (entry.body ? !bodyMatches : !headingMatches) return [];

    const headingRank = heading === phrase ? 60 : heading.includes(phrase) ? 40 : headingMatches * 4;
    const bodyRank = body.includes(phrase) ? 20 : bodyMatches * 3;
    const rank = entry.body ? bodyRank + Math.min(headingRank, 15) : headingRank;
    const offset = body.includes(phrase) ? body.indexOf(phrase) : body.indexOf(terms.find((term) => body.includes(term)) ?? "");
    const start = body.lastIndexOf(" ", Math.max(0, offset - 30)) + 1;
    const end = start + 145;
    const excerpt = `${start > 0 ? "…" : ""}${entry.body.slice(start, end).trim()}${end < body.length ? "…" : ""}`;

    return [{ ...entry, rank, excerpt }];
  });

  const shownSections = new Set<string>();
  return matches.sort((left, right) => right.rank - left.rank).filter(({ sectionHref }) => {
    if (shownSections.has(sectionHref)) return false;
    shownSections.add(sectionHref);
    return true;
  }).slice(0, 8);
}

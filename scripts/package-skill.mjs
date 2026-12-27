import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = resolve(process.argv[2] ?? join(root, "dist/omi-skill.tar.gz"));
const referenceNames = [
  "AGENTS.md", "Architecture.md", "Build.md", "Documentation.md", "Fmt.md",
  "LanguageSpec.md", "Linter.md", "Migration.md", "Modules.md", "QuickStart.md", "Tests.md",
];
const sources = new Map([
  ["SKILL.md", "skills/omi/SKILL.md"],
  ...referenceNames.map((name) => [`references/${name}`, `docs/${name}`]),
]);
const markdown = unified().use(remarkParse).use(remarkGfm);
const files = new Map(await Promise.all(
  [...sources].map(async ([destination, source]) => {
    const text = await readFile(join(root, source), "utf8");
    // The website adds decorative tool logos at the top of some pages.
    return [destination, text.replace(/^<img src="\/tool-logos\/[^\n]+>\r?\n\r?\n/, "")];
  }),
));

function checkLinks(node, file) {
  if (["link", "image", "definition"].includes(node.type)) {
    const from = new URL(file, "https://skill.invalid/");
    const target = new URL(node.url, from);
    if (target.origin === from.origin && !files.has(decodeURIComponent(target.pathname.slice(1)))) {
      throw new Error(`${file}: ${node.url} points outside the packaged Markdown`);
    }
  }
  for (const child of node.children ?? []) {
    checkLinks(child, file);
  }
}

for (const [file, text] of files) {
  checkLinks(markdown.parse(text), file);
}

const staging = await mkdtemp(join(tmpdir(), "omi-skill-"));
try {
  const skill = join(staging, "omi");
  await mkdir(join(skill, "references"), { recursive: true });
  await Promise.all([...files].map(([file, text]) => writeFile(join(skill, file), text)));
  await mkdir(dirname(output), { recursive: true });
  execFileSync("tar", ["-czf", output, "-C", staging, "omi"], { stdio: "inherit" });
} finally {
  await rm(staging, { recursive: true, force: true });
}
console.log(`Packaged ${files.size} Markdown files in ${output}`);

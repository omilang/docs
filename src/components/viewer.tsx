import MarkdownPreview from "@uiw/react-markdown-preview";
import { Link } from "react-router";
import { docs } from "@/config/docs";
import { rehypeSearchAnchors } from "@/lib/docs-search";
import MermaidDiagram from "./mermaid";

type viewerProps = {
    source: string
    file: string
}

export default function Viewer({ source, file }: viewerProps) {
    const markdownUrl = new URL(file, window.location.origin);

    return (
        <MarkdownPreview
            className="docs-markdown"
            source={source}
            wrapperElement={{ "data-color-mode": "dark" }}
            rehypePlugins={[rehypeSearchAnchors]}
            rehypeRewrite={(node) => {
                if (node.type !== "element" || node.tagName !== "pre") return;

                const [code] = node.children;
                if (code?.type !== "element" || code.tagName !== "code") return;

                const classes = code.properties.className;
                if (!Array.isArray(classes) || !classes.includes("language-mermaid")) return;

                node.properties.dataMermaidSource = code.children
                .map((child) => (child.type === "text" ? child.value : ""))
                .join("");
            }}
            components={{
                // Map Markdown file links to routes from the docs config, preserving queries and fragments.
                a({ node: _node, href, ...props }) {
                    if (href && !/^(?:#|\/\/|[a-z][a-z\d+.-]*:)/i.test(href)) {
                        const url = new URL(href, markdownUrl);
                        const page = docs.find(({ file }) => url.pathname === `/${file}`);

                        if (page && url.origin === markdownUrl.origin) {
                            return <Link to={`${page.path}${url.search}${url.hash}`} {...props} />;
                        }
                    }

                    return <a href={href} {...props} />;
                },
                img({ node: _node, src, ...props }) {
                    const isLocal = src && !/^(?:\/\/|[a-z][a-z\d+.-]*:)/i.test(src);
                    const url = isLocal ? `${import.meta.env.BASE_URL}${src.replace(/^(?:\.\/|\/)?(?:public\/)?/, "")}` : src;

                    return <img src={url} {...props} />;
                },
                pre({ node, ...props }) {
                const source = node?.properties.dataMermaidSource;

                if (typeof source === "string") {
                    return <MermaidDiagram source={source} />;
                }

                return <pre {...props} />;
                },
            }}
        />
    )
}

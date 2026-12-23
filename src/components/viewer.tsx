import MarkdownPreview from "@uiw/react-markdown-preview";
import MermaidDiagram from "./mermaid";

type viewerProps = {
    source: string
}

export default function Viewer({source}: viewerProps){
    return (
        <MarkdownPreview
            className="docs-markdown"
            source={source}
            wrapperElement={{ "data-color-mode": "dark" }}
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
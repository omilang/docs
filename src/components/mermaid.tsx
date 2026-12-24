import { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: false,
  theme: "dark",
  securityLevel: "strict",
  flowchart: { useMaxWidth: false },
});

export default function MermaidDiagram({ source }: { source: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const diagram = document.createElement("div");
    diagram.textContent = source;
    container.append(diagram);

    void mermaid.run({ nodes: [diagram] }).catch(() => {
      diagram.textContent = "Could not render Mermaid diagram.";
    });

    return () => diagram.remove();
  }, [source]);

  return <div ref={containerRef} className="docs-diagram" role="region" aria-label="Mermaid diagram" tabIndex={0} />;
}

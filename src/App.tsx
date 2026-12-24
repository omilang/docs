import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import Viewer from "./components/viewer";
import { getMarkdown } from "./lib/docs-content";
import "./lib/syntax";
import "./markdown.css"

export default function App({ file }: { file: string }) {
  const markdown = getMarkdown(file);
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash.length > 1) {
      let id: string;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }

      const target = document.getElementById(id);
      if (!target) return;

      target.setAttribute("data-doc-target", "");
      target.scrollIntoView({ block: "start" });
      return () => target.removeAttribute("data-doc-target");
    } else if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [key, hash, navigationType]);

  return (
    <div className="mx-auto w-full max-w-[86rem] px-4 pt-3 sm:px-5">
      <Navbar />
      <main className="grid gap-8 pb-8 pt-7 md:grid-cols-[13.5rem_minmax(0,1fr)] md:gap-16 md:pt-12">
        <Sidebar />
        <article className="min-w-0">
          {/* Viewer uses the Markdown file path to resolve links relative to the source file. */}
          <Viewer source={markdown} file={file} />
        </article>
      </main>
    </div>
  )
}

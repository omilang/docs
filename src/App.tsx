import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import Viewer from "./components/viewer";
import "./lib/syntax";
import "./markdown.css"

const markdownFiles = import.meta.glob<string>(
  ["../README.md", "../docs/*.md"],
  { eager: true, query: "?raw", import: "default" },
);

export default function App({ file }: { file: string }) {
  const markdown = markdownFiles[`../${file}`];
  // Scroll to a linked heading when present. Otherwise reset to the top on push or replace.
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      try {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
      } catch {
        // A malformed URL fragment has no matching heading
      }
    } else if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, navigationType]);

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

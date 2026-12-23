import MarkdownPreview from "@uiw/react-markdown-preview";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";

const markdownFiles = import.meta.glob<string>(
  ["../README.md", "../docs/*.md"],
  { eager: true, query: "?raw", import: "default" },
);

export default function App({ file }: { file: string }) {
  const markdown = markdownFiles[`../${file}`];

  return (
    <div className="mx-auto w-full max-w-[86rem] px-4 pt-3 sm:px-5">
      <Navbar />
      <main className="grid gap-8 pb-8 pt-7 md:grid-cols-[13.5rem_minmax(0,1fr)] md:gap-16 md:pt-12">
        <Sidebar />
        <article className="min-w-0">
          <MarkdownPreview
            source={markdown}
            wrapperElement={{ "data-color-mode": "dark" }}
            style={{ backgroundColor: "transparent" }}
          />
        </article>
      </main>
    </div>
  )
}

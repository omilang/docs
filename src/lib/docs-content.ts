const markdownFiles = import.meta.glob<string>(
  ["../../README.md", "../../docs/*.md"],
  { eager: true, query: "?raw", import: "default" },
);

export function getMarkdown(file: string) {
  return markdownFiles[`../../${file}`];
}

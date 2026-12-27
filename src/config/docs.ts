import { pages } from "./pages.ts";

export const docs = [
  { title: "Overview", path: pages.ROOT, file: "README.md" },
  { title: "Quick start", path: "/quick-start", file: "docs/QuickStart.md" },
  { title: "Language guide", path: "/language-guide", file: "docs/Documentation.md" },
  { title: "Language specification", path: "/language-specification", file: "docs/LanguageSpec.md" },
  { title: "Standard library", path: "/standard-library", file: "docs/Modules.md" },
  { title: "Omi Tests", path: "/tests", file: "docs/Tests.md" },
  { title: "Omi Linter", path: "/linter", file: "docs/Linter.md" },
  { title: "Omi Fmt", path: "/fmt", file: "docs/Fmt.md" },
  { title: "Omi Build", path: "/build", file: "docs/Build.md" },
  { title: "Migrating to 2.0", path: "/migration", file: "docs/Migration.md" },
  { title: "AGENTS.md", path: "/agents-md", file: "docs/AGENTS.md" },
  { title: "Skill", path: "/skill", file: "docs/Skill.md" },
  { title: "Architecture", path: "/architecture", file: "docs/Architecture.md" },
] as const;

# Skill

The `omi` skill gives coding agents instructions for writing, reviewing, and testing Omi code. It includes local Markdown references for Omi 2.0.0, covering syntax, standard-library APIs, native tests, CLI tools, and migration from 1.6.

## Install with Skills CLI

With Node.js and `npx` available, run this from your project directory and select your agent when prompted.

```bash
npx --yes skills@latest add https://docs.omilang.fun/omi-skill.tar.gz
```

For a project install in Codex without prompts, add `-a codex -y` to the command. Add `-g` if you want to install for your user account across projects. Run `npx skills list` to check the project install, or `npx skills list -g` for a global install.

The archive contains `SKILL.md` and Markdown references assembled from the [Omi documentation repository](https://github.com/omilang/docs). Install the Omi runtime separately using the [quick start](QuickStart.md) when you need to run or test code.

## Use the skill

Ask your agent to use the `omi` skill and give it a file, an outcome, and any project commands it should follow. In Codex, invoke it with `$omi`. For example:

> $omi Review `src/config.omi`. Check the project's Omi version, verify the `omi:json` calls against the bundled reference, and run the relevant native tests. Tell me which checks passed.

Use your project's [AGENTS.md](AGENTS.md) to specify details such as entry points, test paths, or your project's Omi version. The agent can use the installed language references offline. To refresh them after a documentation update, run `npx skills update` for the project install or `npx skills update -g` for the global install.

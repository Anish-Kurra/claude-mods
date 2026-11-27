# claude-mods

Mods that make Claude Code look fancy and spend fewer tokens.

- **aurora**: a night-sky theme for the Claude desktop and mobile apps. Aurora ribbons drift slowly over a starry sky, with an ink-blue palette, gradient message bubbles, glassy reply cards and an optional soft ambient sound (press the speaker in the session's title bar).
- **stardust**: a live status line with turn stats (time, tool calls), starlit spinner words, a toast after long turns, and a gradient badge in the terminal's status bar.
- **lean**: saves tokens. Command output over 8,000 characters is cut to its first and last 60 lines (add `# lean:full` to a command to keep it whole); whole-file reads of lockfiles, `node_modules`, build output and minified files are turned away in favour of Grep or a ranged Read; compaction summaries are kept tight; and the status line shows how full the context is, with a heads-up at 75% and 90%.

## Install

At the prompt of a terminal session:

```
/plugin install aurora --marketplace Anish-Kurra/claude-mods
/plugin install stardust --marketplace Anish-Kurra/claude-mods
/plugin install lean --marketplace Anish-Kurra/claude-mods
```

Answer `y` to add the marketplace, then pick the **user** scope so the mods load in every session.

From a shell:

```bash
claude plugin install aurora --marketplace Anish-Kurra/claude-mods
```

```bash
claude plugin install stardust --marketplace Anish-Kurra/claude-mods
```

```bash
claude plugin install lean --marketplace Anish-Kurra/claude-mods
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `Anish-Kurra/claude-mods`, then Add plugin.

This repository is private: installing needs read access on GitHub and a git credential for github.com on your machine (an SSH key, or `gh auth login` then `gh auth setup-git`).

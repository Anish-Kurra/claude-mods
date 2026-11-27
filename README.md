# claude-mods

Two mods that make Claude Code look fancy.

- **aurora**: a deep-navy night theme for the Claude desktop and mobile apps. Soft aurora ribbons drift slowly across a starry, solid navy sky, with a navy palette, gradient message bubbles, glassy reply cards and an optional soft ambient sound (press the speaker in the session's title bar).
- **stardust**: a live status line with turn stats (time, tool calls), starlit spinner words, a toast after long turns, and a gradient badge in the terminal's status bar.

## Install

At the prompt of a terminal session:

```
/plugin install aurora --marketplace Anish-Kurra/claude-mods
/plugin install stardust --marketplace Anish-Kurra/claude-mods
```

Answer `y` to add the marketplace, then pick the **user** scope so the mods load in every session.

From a shell:

```bash
claude plugin install aurora --marketplace Anish-Kurra/claude-mods
```

```bash
claude plugin install stardust --marketplace Anish-Kurra/claude-mods
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `Anish-Kurra/claude-mods`, then Add plugin.

This repository is private: installing needs read access on GitHub and a git credential for github.com on your machine (an SSH key, or `gh auth login` then `gh auth setup-git`).

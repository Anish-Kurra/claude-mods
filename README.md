# claude-mods

Mods that make Claude Code look fancy and keep you on top of your sessions.

- **aurora**: a night-sky theme for the Claude desktop and mobile apps. Aurora ribbons drift slowly over a starry sky, with an ink-blue palette, gradient message bubbles, glassy reply cards and an optional soft ambient sound (press the speaker in the session's title bar).
- **haze**: a light theme for the Claude desktop and mobile apps: a soft sky-blue and sand haze as the backdrop, a matching tinted palette and gently lifted message cards.
- **haze-light**: a brighter take on haze: off-white panels, a pale sky-blue and sand backdrop that reaches lower down the screen, and thin glass so the backdrop shows through the sidebar and title bar.
- **needs-you**: a "Waiting on you" row under the prompt in the Claude desktop app, with a button for each of your other Code sessions that has a question or approval waiting. Click one to open that session beside the one you're in. It checks every 15 seconds and makes no model calls.
- **stardust**: a live status line with turn stats (time, tool calls), starlit spinner words, a toast after long turns, and a gradient badge in the terminal's status bar.

## Install

At the prompt of a terminal session:

```
/plugin install aurora --marketplace Anish-Kurra/claude-mods
/plugin install stardust --marketplace Anish-Kurra/claude-mods
/plugin install haze --marketplace Anish-Kurra/claude-mods
/plugin install haze-light --marketplace Anish-Kurra/claude-mods
/plugin install needs-you --marketplace Anish-Kurra/claude-mods
```

Install haze or haze-light, not both: each sets the whole theme.

Answer `y` to add the marketplace, then pick the **user** scope so the mods load in every session.

From a shell:

```bash
claude plugin install aurora --marketplace Anish-Kurra/claude-mods
```

```bash
claude plugin install stardust --marketplace Anish-Kurra/claude-mods
```

```bash
claude plugin install haze --marketplace Anish-Kurra/claude-mods
```

```bash
claude plugin install haze-light --marketplace Anish-Kurra/claude-mods
```

```bash
claude plugin install needs-you --marketplace Anish-Kurra/claude-mods
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `Anish-Kurra/claude-mods`, then Add plugin.

This repository is private: installing needs read access on GitHub and a git credential for github.com on your machine (an SSH key, or `gh auth login` then `gh auth setup-git`).

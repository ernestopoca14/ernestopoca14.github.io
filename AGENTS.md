# AGENTS.md

My public blog (Quartz v5), published at https://blog.netohomelab.com (a Cloudflare Worker in front of GitHub Pages, https://ernestopoca14.github.io). **Kind: 🌐 website.** **Public repo.**

General rules: `~/code/agent-kit/rules/personal.md`. New posts: `draft-post` skill (drafts in the vault, privacy check first).

## Layout

`content/` posts · `quartz/` the engine (upstream, change only to update) · `quartz.config.yaml` site settings · `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

## Checks before a PR

- `gitleaks git . --log-opts=origin/main..HEAD`
- `npm ci && npm run check && npm test`
- `npx quartz build`, then screenshots of each changed page at 390 px and 1366 px

## Privacy check (every post, every PR)

No IPs, hostnames or domains of my homelab, Tailscale names, fingerprints, tokens, private repo names, family details or client names. When unsure, leave it out and ask.

## Don'ts

- Merging deploys: the site is live minutes after a merge to `main`.
- Don't edit `quartz/` for a post; updating Quartz is its own PR (see README).

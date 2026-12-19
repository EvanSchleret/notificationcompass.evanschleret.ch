# NotificationCompass documentation

This Nuxt site documents [NotificationCompass](https://github.com/EvanSchleret/NotificationCompass) v2.1.0 at [notificationcompass.evanschleret.ch](https://notificationcompass.evanschleret.ch).

## Preview and verify

Use Bun and a recent Node.js version with native SQLite support.

```bash
bun install --frozen-lockfile
bun run dev
```

Run the following in a second terminal. Substitute the port printed by Nuxt.

```bash
bun run lint
bun run typecheck
bun run check:docs http://localhost:3000
git diff --check
```

## Maintain the site

Keep project identity, repositories, install commands and homepage shortcuts in docs.config.ts. Edit content/index.md for the introduction and content/docs for guides. Preserve the public paths when reordering files. The MCP resources also reference the landing page and integration checklist by filename.

Check the published Composer version against its Git tag. Follow AGENTS.md and the local skills under .agents/skills. Exercise the digest guide with a disposable database and log mailer. Verify search, raw Markdown, /llms.txt, MCP and the GitHub release timeline.

SITE_URL overrides the canonical origin. GITHUB_TOKEN is optional and server-only. Keep local values in .env.

## Run the production container

From the repository root, create the release image and start it locally.

```bash
docker build -t notificationcompass-docs .
docker run --rm -p 127.0.0.1:3000:3000 notificationcompass-docs
```

Open http://localhost:3000/docs/getting-started. The runtime uses Bun on port 3000 and contains only the Nitro output from the build stage. Set `NITRO_HOST` or `NITRO_PORT` at runtime to change the listener. Adjust the container port mapping accordingly. Nuxt Content creates its SQLite database in the writable application directory on first use.

# Working on this documentation site

Use the local skills in this repository. Read the relevant SKILL.md before editing.

- For a new site or a rebrand, follow `.agents/skills/initialize-package-docs/SKILL.md`.
- For guides, API changes, release reviews and migrations, follow `.agents/skills/maintain-package-docs/SKILL.md`.

## Boundaries

Work in the documentation repository. Treat package sources as read-only evidence. Preserve unrelated work and existing public routes. Keep credentials in local environment variables. All content, release data and client configuration must be safe to publish. Only commit, push, deploy or publish when requested.

## Implementation

Use Bun and the checked-in lockfile. Use typed Vue script setup, Nuxt UI, existing theme tokens and local components. Prefer Markdown and existing MDC blocks for guides. Keep shared identity, commands and navigation in docs.config.ts. Avoid new dependencies for content changes. Keep server rendering safe and examples runnable.

## Verification

1. Run `bun install --frozen-lockfile` on a fresh checkout, then `bun run lint` and `bun run typecheck`.
2. Preview with `bun run dev` and run `bun run check:docs http://localhost:3000` against the actual local port. Never build a Nuxt application for testing.
3. Review changed routes, internal links, search, raw Markdown and code examples. For UI changes, check narrow and wide screens, both color modes, keyboard focus and accessible names.
4. Run `git diff --check`. Report the package revision examined, changes, checks and any remaining uncertainty. Do not claim checks that were skipped.

---
name: maintain-package-docs
description: Audit or update an existing Nuxt package documentation site for a release, API change, migration, example, new guide or broken documentation link.
---

# Maintain package documentation

1. Read AGENTS.md and docs.config.ts. Identify the target release and the previous documented version. For a release review compare their tags in the package checkout. Separate shipped behavior from unreleased main branch changes.
2. Trace changed exports, options, defaults, errors, authorization and compatibility through source, tests and changelog. Locate affected pages and code samples with ripgrep. For audit-only requests return findings with source and page references before making any edits.
3. Edit the smallest relevant set of Markdown files. Give each page a unique frontmatter title and description. Number files for ordering and use public paths without numeric prefixes. Update .navigation.yml for new groups. Reuse existing callouts, code blocks and content components.
4. Show a runnable happy path and explain relevant failure cases. For breaking changes include affected versions, before and after examples, migration order, data risks and a verification step. Keep runtime-specific commands accurate. Avoid duplicating the automatic GitHub release timeline.
5. Check links from docs.config.ts, the header, footer and related guides. Preserve existing URLs or add redirects when moving pages. Follow AGENTS.md verification. For discovery changes also confirm that /llms.txt and the MCP list-pages and get-page tools expose the intended guide and canonical path.

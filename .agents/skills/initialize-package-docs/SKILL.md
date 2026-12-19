---
name: initialize-package-docs
description: Set up a new package documentation site from this Nuxt template, replace starter content, or adapt its branding and ecosystem to another project.
---

# Initialize a package site

1. Read AGENTS.md and inspect the current Git status, origin and default branch. Confirm the target is the requested site. Preserve any already customized pages.
2. Locate the package checkout or its published source. Inspect composer.json or package.json, README, release tags, exports, configuration, tests and examples. Identify the supported release, runtime requirements and smallest working example. Ask for missing source access if the API cannot be verified.
3. Update docs.config.ts. Use the documentation owner/repo and branch for source edits, and public package owner/repo strings for releases. Set name, slug, author, description, logo and verified canonical URL. Leave the URL empty if unknown. Set packages to real install commands and guides to existing local paths.
4. Adapt content/index.md, public/mark.svg and app/components/PackageDiagram.vue to the package. Preserve the editorial hierarchy and responsive layout. Review app/app.config.ts for theme colors. Keep the ecosystem for the same portfolio or disable it. Manage catalogue entries in app/utils/ecosystem.ts and artwork in public/packages.
5. Replace the starter lessons with installation, a verified first use, configuration, common tasks and a reference. Write migration steps only when supported by release evidence. Retain the getting-started, community/releases and community/contributing routes referenced by the layout. Update numbered files, .navigation.yml, homepage shortcuts and internal links together.
6. When the runtime is available, execute the documented quick start end to end in an isolated consumer project at the target release. Install dependencies with the documented commands, run setup and generators, then use the actual generated files with the documented inputs. Verify exit codes and the expected artifact or response. Exercise the validation command if present. Use synthetic data and local transports. Avoid live delivery, production services and changes to the package checkout. Package tests alone cannot verify this path.
7. If a step fails, reproduce it from a clean state, identify the affected release, document the limitation and verify any alternative before recommending it. If a prerequisite is missing, report the exact blocked step. Include the executed commands, runtime versions and observed result in the handoff.
8. Adapt README.md for maintainers. Keep the local agent instructions and checks. Search for leftover starter text and template repository links. Run the verification steps in AGENTS.md and report any missing project facts.

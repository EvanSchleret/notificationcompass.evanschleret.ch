# Contributing to NotificationCompass

Thank you for considering a contribution to NotificationCompass.

## Development setup

Requirements:

- Bun 1.2 or newer
- Node.js 20 or newer

Install dependencies and start the documentation site:

```bash
bun install
bun run dev
```

The project is a Nuxt application. Documentation pages live in `content/docs`.

## Checks

Run the linter before opening a pull request:

```bash
bun run lint
```

The repository currently does not define an automated test script. Include relevant verification details in your pull request.

## Pull requests

- Keep changes focused and explain the user-facing outcome.
- Update documentation when behavior, configuration, or public APIs change.
- Add or update checks when changing behavior.
- Keep commits clear and avoid unrelated formatting changes.
- Call out breaking changes, migration steps, and known limitations.

## Issues and discussions

Use GitHub issues for reproducible bugs and focused feature requests. Include the NotificationCompass version, environment details, reproduction steps, and the expected and actual behavior.

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) in all project spaces.

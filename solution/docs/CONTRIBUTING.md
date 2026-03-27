# Contributing to Task Manager

Thank you for considering contributing to this project. This document outlines how to get started.

## Development setup

1. Fork the repository and clone your fork.
2. Install dependencies: `npm install`
3. Create a branch for your work: `git checkout -b feat/your-feature`
4. Make your changes.
5. Ensure your code passes lint and format checks:
   ```bash
   npm run lint
   npm run format:check
   ```
6. Commit your changes (pre-commit hooks will run automatically).
7. Push your branch and open a pull request.

## Commit conventions

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` — a new feature
- `fix:` — a bug fix
- `docs:` — documentation changes
- `style:` — formatting, semicolons, etc. (not CSS)
- `refactor:` — code change that neither fixes a bug nor adds a feature
- `test:` — adding or correcting tests
- `chore:` — build process, dependencies, tooling

Examples:

```
feat: add task filtering by date range
fix: correct priority sort order
docs: update environment variable table
```

## Code style

- Code is formatted automatically by Prettier on save and on commit.
- ESLint enforces TypeScript best practices.
- Use `const` over `let`; never use `var`.
- Use strict equality (`===`) everywhere.
- Use consistent type imports (`import type { ... }`).

## File naming

- TypeScript files: `kebab-case.ts` (e.g., `task-manager.ts`)
- Components: `PascalCase.svelte` (e.g., `TaskList.svelte`)
- Folders: `kebab-case` (e.g., `features/tasks/`)

## Pull requests

- Fill out the PR template completely.
- Keep PRs focused on a single concern.
- Add a description of what changed and why.
- Reference any related issues.

## Questions?

Open an issue or reach out in the team Slack channel.

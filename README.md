# pen-workshop-scaffolding

**Project Scaffolding — The boring stuff that makes projects maintainable**

A hands-on workshop for junior developers and interns covering the tooling, configuration, and conventions that turn a messy codebase into a professional, maintainable project. You will start with a broken, poorly structured project and progressively layer on the configuration and tooling used in real production codebases.

## Prerequisites

- Node.js 20+ installed (`node --version`)
- npm 10+ installed (`npm --version`)
- VS Code (recommended) or another editor with TypeScript support
- A terminal you are comfortable using
- Basic familiarity with TypeScript syntax (you do NOT need to be an expert)
- Git installed and configured

## Duration

Approximately **5-6 hours** (can be split across sessions).

## What you will learn

By the end of this workshop you will be able to:

- Read and write a correct `package.json` from scratch
- Configure Vite as a build tool with path aliases and dev server options
- Set up TypeScript with strict, production-ready settings
- Create an ESLint flat config with TypeScript rules
- Integrate Prettier for consistent formatting without ESLint conflicts
- Configure your editor for a seamless developer experience
- Set up pre-commit hooks with Husky and lint-staged
- Handle environment variables safely with typing and `.gitignore` rules
- Organize a project using feature-based folder structure and conventions
- Write documentation that helps other developers contribute

## Workshop structure

This workshop is **progressive** — each exercise builds on the previous one. You start with the `starter/` folder, which contains a small but realistic TypeScript project (a CLI task manager). The project is intentionally broken and messy. Each exercise adds a layer of configuration until you arrive at a properly scaffolded project.

| #  | Exercise                        | Focus                                    |
|----|---------------------------------|------------------------------------------|
| 01 | package.json Anatomy            | Fields, scripts, dependency sections     |
| 02 | Vite Configuration              | vite.config.ts, dev server, aliases      |
| 03 | TypeScript Setup                | tsconfig.json, strict mode, paths        |
| 04 | Linting with ESLint             | Flat config, TypeScript rules            |
| 05 | Formatting with Prettier        | .prettierrc, integration with ESLint     |
| 06 | Editor Configuration            | .editorconfig, VS Code settings          |
| 07 | Pre-commit Hooks                | Husky, lint-staged                       |
| 08 | Environment Variables           | .env, VITE_ prefix, TypeScript typing    |
| 09 | Project Structure & Conventions | Feature folders, barrel exports, naming  |
| 10 | Documentation & DX              | README template, CONTRIBUTING, PR template |

## How to use this workshop

1. Open `WORKSHOP.md` and follow the exercises in order.
2. The `starter/` folder is your working copy. Copy it to a new directory or work in place.
3. The `solution/` folder contains the fully configured end state. Refer to it if you get stuck, but try each exercise on your own first.
4. Each exercise lists **Tasks**, **Expected outcome**, and **What to observe** sections.

## Tips

- Do not skip exercises. Each one builds on the last.
- Run commands and observe the output. Do not just copy-paste blindly.
- If something breaks, read the error message carefully before looking at the solution.
- Ask questions. The best developers are the ones who ask "why?" not just "how?"

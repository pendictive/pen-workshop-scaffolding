# Workshop: Project Scaffolding

**The boring stuff that makes projects maintainable.**

Every production codebase you will work on has a layer of configuration files around the actual application code. These files control how code is compiled, linted, formatted, built, and shipped. Most tutorials skip over them entirely. This workshop does not.

You will start with a broken, messy project and progressively add every layer of configuration used in a real production codebase. By the end, the same code will be properly typed, linted, formatted, structured, and documented.

---

## Before you begin

1. Copy the `starter/` folder to a working directory:
   ```bash
   cp -r starter/ my-project/
   cd my-project/
   ```
2. Initialize a git repository so you can track your changes:
   ```bash
   git init
   git add -A
   git commit -m "initial broken state"
   ```
3. Open the project in VS Code (or your preferred editor).
4. Keep a terminal open in the project root.

---

## Exercise 01 — package.json Anatomy

**Duration:** ~30 minutes

### Background

`package.json` is the identity card of every Node.js project. It tells npm what your project is called, what version it is, what scripts it can run, and what packages it depends on. Getting it wrong causes confusing errors that waste hours of debugging time.

### Your starting point

Open `package.json` in the starter. It has several problems:

1. **`name`** contains spaces. npm package names must be lowercase and use hyphens, not spaces.
2. **`ver`** is not a valid field. The correct field is `version`, and it must follow semver (e.g., `0.1.0`, not `0.1`).
3. **`type`** is missing. Modern projects using ES modules need `"type": "module"`.
4. **`private`** is missing. Without this, you risk accidentally publishing to npm.
5. **`scripts`** have wrong names. `start` should be `dev` (convention for Vite projects). `build-prod` should just be `build`. `preview site` contains a space, which is invalid.
6. **`dependencies`** contains packages that should be in `devDependencies`. TypeScript, Vite, and `@types/*` are build tools, not runtime dependencies.
7. **`engines`** is missing. This tells collaborators which Node.js version is required.

### Tasks

1. Fix the `name` field to be a valid npm package name: `task-manager`.
2. Rename `ver` to `version` and set it to `0.1.0`.
3. Add `"type": "module"`.
4. Add `"private": true`.
5. Fix the script names:
   - `start` -> `dev`
   - `build-prod` -> `build`
   - `preview site` -> `preview`
6. Move `typescript`, `vite`, and `@types/node` from `dependencies` to `devDependencies`. Leave `dependencies` as an empty object.
7. Add an `engines` field requiring Node.js >= 20 and npm >= 10.

### Expected outcome

Your `package.json` should look like the one in `solution/package.json` (ignoring the lint/format/husky scripts which you will add later).

### What to observe

- Run `npm install` after fixing the file. It should complete without warnings about invalid fields.
- Run `npm run dev` — it should start Vite (though it may fail because there is no vite config yet, which is fine).
- Think about why dev tools go in `devDependencies`: they are not shipped to production. When someone runs `npm install --production`, dev dependencies are skipped.

---

## Exercise 02 — Vite Configuration

**Duration:** ~30 minutes

### Background

Vite is the build tool used by Svelte, and increasingly by the broader frontend ecosystem. Out of the box it works with zero configuration, but real projects always customize it. A `vite.config.ts` file lets you control the dev server, build output, path aliases, and plugins.

### Tasks

Create a file called `vite.config.ts` in the project root with the following settings:

1. **Dev server:**
   - Port: `3000`
   - Open the browser automatically on start: `true`
   - Strict port (fail if port 3000 is taken instead of trying another): `true`

2. **Build options:**
   - Target: `es2022`
   - Output directory: `dist`
   - Enable source maps: `true`

3. **Path aliases:**
   - Map `@/` to the `src/` directory. This lets you write `import { foo } from "@/lib/utils"` instead of `import { foo } from "../../lib/utils"`.

Use `defineConfig` from Vite for type safety, and `resolve` from `node:path` for the alias path.

```ts
import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  // your config here
});
```

### Expected outcome

- `npm run dev` should start on port 3000 and open a browser tab.
- The `@/` alias will not work in TypeScript yet (that requires tsconfig paths, which is the next exercise), but Vite will resolve it at build time.

### What to observe

- Notice that Vite uses TypeScript for its config file. This gives you autocomplete and type checking.
- The `__dirname` variable gives you the absolute path to the directory containing the config file. This is important for path aliases — relative paths would break depending on where you run the command from.
- Compare your config to `solution/vite.config.ts`.

---

## Exercise 03 — TypeScript Setup

**Duration:** ~40 minutes

### Background

TypeScript's `tsconfig.json` controls how your code is type-checked. A loose configuration lets bugs slip through. A strict configuration catches them early. Most teams start loose and gradually tighten — but it is much easier to start strict.

### Tasks

Create a `tsconfig.json` in the project root:

1. **Compiler target and module:**
   ```json
   "target": "ES2022",
   "module": "ESNext",
   "moduleResolution": "bundler",
   "lib": ["ES2022", "DOM", "DOM.Iterable"]
   ```
   - `"moduleResolution": "bundler"` tells TypeScript that a bundler (Vite) will handle module resolution, so it should not enforce Node.js-style rules.

2. **Strict settings:**
   ```json
   "strict": true,
   "noUncheckedIndexedAccess": true,
   "noEmit": true,
   "isolatedModules": true,
   "verbatimModuleSyntax": true,
   "skipLibCheck": true
   ```
   - `strict: true` enables a bundle of strict checks all at once: `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, and more.
   - `noEmit: true` — Vite handles the actual compilation. TypeScript is only used for type checking.
   - `isolatedModules: true` — required by Vite because it compiles each file independently.
   - `verbatimModuleSyntax: true` — enforces using `import type` for type-only imports, which helps tree-shaking.

3. **Path aliases (matching Vite):**
   ```json
   "baseUrl": ".",
   "paths": {
     "@/*": ["src/*"]
   }
   ```

4. **Other settings:**
   ```json
   "forceConsistentCasingInFileNames": true,
   "resolveJsonModule": true,
   "esModuleInterop": true
   ```

5. **Include and exclude:**
   ```json
   "include": ["src/**/*.ts", "vite.config.ts", "eslint.config.js"],
   "exclude": ["node_modules", "dist"]
   ```

### Expected outcome

After creating `tsconfig.json`, run `npx tsc --noEmit` from your project root. You will likely see type errors in the starter code — that is expected. The strict settings are catching real issues:

- `var` usage (prefer `const`)
- Loose equality (`==` instead of `===`)
- Missing return type annotations
- Inconsistent spacing (not a TS error, but your editor may start showing issues)

Do not fix these errors yet. Exercises 04 and 05 will handle that.

### What to observe

- Open a `.ts` file in VS Code. You should see red squiggles where TypeScript found issues. Hover over them to read the error messages.
- The `@/` import alias should now resolve in your editor. Try typing `import { } from "@/` and see if autocomplete offers files from `src/`.
- Notice how `paths` in `tsconfig.json` mirrors `resolve.alias` in `vite.config.ts`. Both must agree, or imports will work at build time but fail type checking (or vice versa).

### Common gotchas

| Setting | Why it matters |
|---|---|
| `moduleResolution: "bundler"` | Without this, TypeScript may reject valid imports that Vite handles fine. |
| `isolatedModules: true` | Vite compiles each file in isolation. Without this flag, you could write code that TypeScript accepts but Vite cannot compile. |
| `verbatimModuleSyntax: true` | Forces `import type { Foo }` instead of `import { Foo }` for types. This prevents importing a type as if it were a value, which would crash at runtime. |

---

## Exercise 04 — Linting with ESLint

**Duration:** ~40 minutes

### Background

A linter analyzes your code for potential bugs, style issues, and bad practices without running it. ESLint is the standard linter for JavaScript and TypeScript. As of ESLint 9, the recommended configuration format is "flat config" — a single `eslint.config.js` file that exports an array of config objects. This replaces the older `.eslintrc` format.

### Tasks

1. **Install ESLint and TypeScript plugin:**
   ```bash
   npm install -D eslint @eslint/js typescript-eslint
   ```

2. **Create `eslint.config.js`** in the project root:

   ```js
   import js from "@eslint/js";
   import tseslint from "typescript-eslint";

   export default tseslint.config(
     js.configs.recommended,
     ...tseslint.configs.recommended,
     {
       files: ["**/*.ts"],
       rules: {
         "@typescript-eslint/no-unused-vars": [
           "error",
           { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
         ],
         "@typescript-eslint/no-explicit-any": "warn",
         "@typescript-eslint/consistent-type-imports": "error",
         "no-console": "warn",
         eqeqeq: ["error", "always"],
         "prefer-const": "error",
         "no-var": "error",
       },
     },
     {
       ignores: ["dist/", "node_modules/"],
     },
   );
   ```

3. **Add lint scripts** to your `package.json`:
   ```json
   "lint": "eslint .",
   "lint:fix": "eslint . --fix"
   ```

4. **Run the linter:**
   ```bash
   npm run lint
   ```

### Expected outcome

ESLint will report multiple errors in the starter code:

- **`no-var`**: The code uses `var` in `app.ts`. Should be `const`.
- **`eqeqeq`**: Loose equality (`==`) is used instead of strict equality (`===`).
- **`@typescript-eslint/no-explicit-any`**: `window as any` will trigger a warning.
- **`@typescript-eslint/consistent-type-imports`**: Type-only imports should use `import type`.

Do not fix all of these manually. Some can be auto-fixed:

```bash
npm run lint:fix
```

This will automatically fix `no-var` -> `const`, `eqeqeq` -> `===`, and `consistent-type-imports`. You may need to manually fix a few remaining issues.

### What to observe

- Look at which errors ESLint auto-fixed and which it could not. Auto-fixable rules save enormous time.
- The `argsIgnorePattern: "^_"` setting means function arguments starting with `_` are allowed to be unused. This is a common convention for intentionally unused parameters.
- The flat config format is just JavaScript. You can add conditional logic, spread shared configs, and compose rules programmatically. This is a significant improvement over JSON-based `.eslintrc`.
- Compare your config to `solution/eslint.config.js`.

---

## Exercise 05 — Formatting with Prettier

**Duration:** ~30 minutes

### Background

Linters catch bugs. Formatters enforce style. Prettier is an opinionated code formatter that handles indentation, semicolons, quotes, line length, and trailing commas. The key insight: when formatting is automated, teams stop arguing about style.

It is important that ESLint and Prettier do not conflict. ESLint should handle code quality rules (unused variables, type safety). Prettier should handle formatting rules (indentation, semicolons). With modern ESLint flat config and `typescript-eslint`, this separation is clean — the ESLint config above does not include any formatting rules.

### Tasks

1. **Install Prettier:**
   ```bash
   npm install -D prettier
   ```

2. **Create `.prettierrc`** in the project root:
   ```json
   {
     "semi": true,
     "singleQuote": false,
     "tabWidth": 2,
     "trailingComma": "all",
     "printWidth": 100,
     "bracketSpacing": true,
     "arrowParens": "always",
     "endOfLine": "lf"
   }
   ```

3. **Create `.prettierignore`:**
   ```
   dist/
   node_modules/
   *.min.js
   package-lock.json
   ```

4. **Add format scripts** to `package.json`:
   ```json
   "format": "prettier --write .",
   "format:check": "prettier --check ."
   ```

5. **Run the formatter:**
   ```bash
   npm run format
   ```

### Expected outcome

Prettier will reformat every file in the project. Run `git diff` to see what changed. You will see:

- Consistent indentation (2 spaces everywhere)
- Semicolons added where missing
- Double quotes standardized
- Trailing commas added to multi-line structures
- Long lines wrapped at 100 characters

### What to observe

- Run `npm run format:check` — it should now report no issues (since you just formatted everything).
- Open a file, mess up the indentation, save it. If your editor has "format on save" enabled with Prettier, it should snap back. (You will configure this in the next exercise.)
- Notice how `.prettierignore` skips `dist/` and `node_modules/`. Without this, Prettier would try to format thousands of files in `node_modules/`.
- The combination of `npm run lint:fix && npm run format` gives you a fully clean codebase in seconds.

---

## Exercise 06 — Editor Configuration

**Duration:** ~20 minutes

### Background

Even with Prettier and ESLint, developers can have different editor settings that cause unnecessary diffs: tabs vs. spaces, different line endings, trailing whitespace. Three files solve this:

- **`.editorconfig`** — a universal standard supported by most editors. It sets basic formatting rules (indent style, line endings) for developers who may not use VS Code.
- **`.vscode/settings.json`** — VS Code workspace settings that override user settings for this project.
- **`.vscode/extensions.json`** — a list of recommended extensions. VS Code prompts developers to install them when they open the project.

### Tasks

1. **Create `.editorconfig`** in the project root:
   ```ini
   root = true

   [*]
   indent_style = space
   indent_size = 2
   end_of_line = lf
   charset = utf-8
   trim_trailing_whitespace = true
   insert_final_newline = true

   [*.md]
   trim_trailing_whitespace = false

   [Makefile]
   indent_style = tab
   ```

2. **Create `.vscode/settings.json`:**
   ```json
   {
     "editor.defaultFormatter": "esbenp.prettier-vscode",
     "editor.formatOnSave": true,
     "editor.codeActionsOnSave": {
       "source.fixAll.eslint": "explicit"
     },
     "typescript.preferences.importModuleSpecifier": "non-relative",
     "files.eol": "\n",
     "files.trimTrailingWhitespace": true,
     "files.insertFinalNewline": true
   }
   ```

3. **Create `.vscode/extensions.json`:**
   ```json
   {
     "recommendations": [
       "esbenp.prettier-vscode",
       "dbaeumer.vscode-eslint",
       "editorconfig.editorconfig",
       "bradlc.vscode-tailwindcss",
       "svelte.svelte-vscode"
     ]
   }
   ```

### Expected outcome

- When you open the project in VS Code, you should see a notification suggesting the recommended extensions.
- Saving any `.ts` file should auto-format it with Prettier and auto-fix ESLint issues.
- The `.editorconfig` ensures that even developers using other editors (JetBrains, Vim, etc.) get consistent indentation.

### What to observe

- The `"source.fixAll.eslint": "explicit"` setting means ESLint auto-fix runs on save. Combined with Prettier's format-on-save, every save cleans up your code automatically.
- The Markdown exception in `.editorconfig` (`trim_trailing_whitespace = false`) exists because Markdown uses trailing spaces for line breaks.
- Notice how `.editorconfig`, Prettier, and VS Code settings all agree on 2-space indentation and LF line endings. Consistency across all three prevents conflicts.

---

## Exercise 07 — Pre-commit Hooks

**Duration:** ~30 minutes

### Background

All the linting and formatting in the world is useless if developers forget to run it. Pre-commit hooks solve this by running checks automatically before every `git commit`. If the checks fail, the commit is rejected.

**Husky** manages Git hooks. **lint-staged** runs linters only on files that are staged for commit (not the entire codebase), which keeps it fast.

### Tasks

1. **Install Husky and lint-staged:**
   ```bash
   npm install -D husky lint-staged
   ```

2. **Initialize Husky:**
   ```bash
   npx husky init
   ```
   This creates a `.husky/` directory and adds a `prepare` script to your `package.json`.

3. **Configure the pre-commit hook.** Replace the contents of `.husky/pre-commit` with:
   ```bash
   npx lint-staged
   ```

4. **Create `.lintstagedrc.json`** in the project root:
   ```json
   {
     "*.ts": ["eslint --fix", "prettier --write"],
     "*.{json,md,html,css}": ["prettier --write"]
   }
   ```

5. **Verify the `prepare` script** exists in `package.json`:
   ```json
   "prepare": "husky"
   ```
   This ensures that when a new developer clones the repo and runs `npm install`, Husky is set up automatically.

6. **Test it.** Make a small change to a `.ts` file, stage it, and commit:
   ```bash
   echo "// test" >> src/utils.ts
   git add src/utils.ts
   git commit -m "test pre-commit hook"
   ```

### Expected outcome

When you commit, you should see lint-staged run ESLint and Prettier on the staged files. If there are unfixable lint errors, the commit will be rejected.

### What to observe

- lint-staged only processes files that are staged (`git add`). If you have unstaged changes in a file, only the staged version is checked.
- The order matters in the lint-staged config: ESLint runs first (and fixes what it can), then Prettier formats the result.
- Try committing a file with a lint error that cannot be auto-fixed (e.g., an unused variable). The commit should fail. Fix the error and try again.
- Look at the `.husky/pre-commit` file — it is just a shell script. You could add any command here (run tests, check commit message format, etc.).

---

## Exercise 08 — Environment Variables

**Duration:** ~30 minutes

### Background

Applications need configuration that changes between environments: API URLs, feature flags, service keys. These values should never be hardcoded and should never be committed to git.

Vite has built-in support for environment variables through `.env` files. The key rule: **only variables prefixed with `VITE_` are exposed to client-side code.** This prevents accidentally leaking server-side secrets to the browser.

### Tasks

1. **Create `.env.example`** in the project root. This file is committed to git and documents which env vars the project expects:
   ```
   VITE_API_URL=http://localhost:8080/api
   VITE_APP_NAME=Task Manager
   VITE_MAX_TASKS=100
   VITE_ENABLE_NOTIFICATIONS=true
   ```

2. **Create `.env.local`** by copying the example. This file is NOT committed to git:
   ```bash
   cp .env.example .env.local
   ```

3. **Update `.gitignore`** to exclude `.env` files (but NOT `.env.example`):
   ```
   .env
   .env.local
   .env.*.local
   ```

4. **Create TypeScript type definitions** for the env vars. Create `src/env.d.ts`:
   ```ts
   /// <reference types="vite/client" />

   interface ImportMetaEnv {
     readonly VITE_API_URL: string;
     readonly VITE_APP_NAME: string;
     readonly VITE_MAX_TASKS: string;
     readonly VITE_ENABLE_NOTIFICATIONS: string;
   }

   interface ImportMeta {
     readonly env: ImportMetaEnv;
   }
   ```

5. **Use the env vars in code.** Look at `solution/src/features/auth/config.ts` for an example of how to read env vars with sensible defaults:
   ```ts
   const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:8080/api";
   ```

### Expected outcome

- `import.meta.env.VITE_API_URL` should autocomplete in your editor.
- `.env.local` should not appear in `git status`.
- `.env.example` should be tracked by git.

### What to observe

- All `VITE_` env vars are strings at runtime, even if the `.env` file value looks like a number or boolean. You must parse them yourself (`Number(...)`, `=== "true"`).
- Try accessing a variable without the `VITE_` prefix: `import.meta.env.SECRET_KEY`. It will be `undefined` in the browser. Vite strips non-prefixed variables from client bundles for security.
- The `env.d.ts` file uses TypeScript declaration merging to add types to the global `ImportMetaEnv` interface. Without it, `import.meta.env.VITE_API_URL` would be typed as `any`.
- The `/// <reference types="vite/client" />` directive loads Vite's base type definitions, which `env.d.ts` then extends.

---

## Exercise 09 — Project Structure & Conventions

**Duration:** ~40 minutes

### Background

The starter project has a flat `src/` folder: `main.ts`, `app.ts`, `utils.ts`, `types.ts`. This works for tiny projects but falls apart as the codebase grows. When a folder has 30 files, finding anything becomes painful.

There are two common approaches:
- **Type-based** (group by file type): `components/`, `utils/`, `types/`, `services/`. Simple but scales poorly — related code is scattered across folders.
- **Feature-based** (group by domain): `features/tasks/`, `features/auth/`. Keeps related code together. This is what we will use.

### Tasks

1. **Create the folder structure:**
   ```
   src/
     features/
       tasks/
         task-manager.ts    (the TaskManager class from app.ts)
         task-renderer.ts   (UI rendering logic, extracted from main.ts)
         index.ts           (barrel export)
       auth/
         config.ts          (app config loading from env vars)
         index.ts           (barrel export)
     lib/
       types.ts             (shared type definitions, moved from src/types.ts)
       utils.ts             (shared utility functions, moved from src/utils.ts)
       index.ts             (barrel export)
     env.d.ts
     main.ts                (simplified — imports from features and lib)
   ```

2. **Move and refactor the code:**
   - Move `types.ts` to `src/lib/types.ts`
   - Move `utils.ts` to `src/lib/utils.ts`
   - Extract the `TaskManager` class from `app.ts` into `src/features/tasks/task-manager.ts`
   - Extract the rendering logic from `main.ts` into `src/features/tasks/task-renderer.ts`
   - Create a config loader in `src/features/auth/config.ts`
   - Delete the old `app.ts`

3. **Create barrel exports** (`index.ts` files) that re-export the public API of each module:

   `src/lib/index.ts`:
   ```ts
   export { generateId, formatDate, truncate, slugify, debounce, groupBy } from "./utils";
   export {
     Priority,
     TaskStatus,
     type Task,
     type TaskFilter,
     type TaskStats,
     type AppConfig,
   } from "./types";
   ```

   `src/features/tasks/index.ts`:
   ```ts
   export { TaskManager } from "./task-manager";
   export { renderTask, renderTaskList } from "./task-renderer";
   ```

4. **Update imports** in `main.ts` to use the new structure with `@/` aliases:
   ```ts
   import { Priority, TaskStatus } from "@/lib";
   import { TaskManager, renderTaskList } from "@/features/tasks";
   ```

5. **Follow naming conventions:**
   - Files: `kebab-case.ts` (e.g., `task-manager.ts`, not `TaskManager.ts`)
   - Folders: `kebab-case` (e.g., `features/tasks/`)
   - Classes: `PascalCase` (e.g., `TaskManager`)
   - Functions/variables: `camelCase` (e.g., `formatDate`)

### Expected outcome

- The app should still work identically after restructuring.
- Run `npm run dev` and verify everything renders.
- Run `npm run lint` and `npm run format:check` — both should pass.

### What to observe

- **Barrel exports** (`index.ts`) let consumers import from the folder name instead of specific files: `import { TaskManager } from "@/features/tasks"` instead of `import { TaskManager } from "@/features/tasks/task-manager"`. This hides internal structure and makes refactoring easier.
- **Feature folders** are self-contained. If you need to delete the auth feature, you delete one folder. With type-based structure, you would need to hunt through `components/`, `utils/`, `types/`, `services/` to find all auth-related code.
- **`lib/`** is for shared, feature-agnostic code. If something is used by multiple features, it belongs in `lib/`. If it is only used by one feature, it stays inside that feature's folder.
- Compare your restructured project to `solution/src/`.

---

## Exercise 10 — Documentation & DX

**Duration:** ~30 minutes

### Background

Documentation is the first thing a new developer sees when they open a project. Good docs save hours of onboarding time. Bad docs (or no docs) force every new person to reverse-engineer the project.

Three documents form the minimum viable documentation for any project:
- **README.md** — what the project is, how to run it, how it is structured.
- **CONTRIBUTING.md** — how to contribute (coding standards, commit conventions, PR process).
- **Pull request template** — a checklist that every PR must fill out.

### Tasks

1. **Create `docs/README.md`** (this would be the project's real README, living at the repo root in a real project). Include:
   - Project name and short description
   - Badges (build status, TypeScript version, license — these can be placeholder/static badges)
   - Prerequisites (Node version, npm version)
   - Installation instructions (`git clone`, `npm install`)
   - Available scripts and what they do (table format)
   - Environment variable documentation (table format, with defaults)
   - Project structure overview (tree diagram)
   - Architecture decisions (brief bullet points explaining tool choices)
   - License

2. **Create `docs/CONTRIBUTING.md`** with:
   - Development setup steps
   - Commit message conventions (use Conventional Commits: `feat:`, `fix:`, `docs:`, etc.)
   - Code style rules (summarize what ESLint and Prettier enforce)
   - File naming conventions
   - PR process

3. **Create `.github/PULL_REQUEST_TEMPLATE.md`** with:
   - "What does this PR do?" section
   - "Why is this change needed?" section
   - Type of change checkboxes (bug fix, feature, breaking change, docs, refactor, chore)
   - "How has this been tested?" section
   - Checklist (code style, self-review, comments, documentation, no warnings)

### Expected outcome

- Your `docs/README.md` should give a new developer everything they need to clone, install, and start working on the project in under 5 minutes.
- The PR template should appear automatically when creating a pull request on GitHub.

### What to observe

- Good documentation is not about being exhaustive — it is about being accurate and concise. A 200-line README that is out of date is worse than a 30-line README that is current.
- The scripts table in the README mirrors what is in `package.json`. When you add a script, update the README. When these drift apart, developers waste time.
- Conventional Commits (`feat:`, `fix:`, etc.) are not just style — they can be used to auto-generate changelogs and determine version bumps.
- Compare your docs to `solution/docs/` and `solution/.github/`.

---

## Wrap-up

Congratulations. You started with a broken `package.json` and a flat folder of messy TypeScript files. You now have:

- A valid `package.json` with correct dependency sections, scripts, and engine requirements
- A Vite config with dev server settings, build options, and path aliases
- A strict TypeScript configuration that catches real bugs
- ESLint with flat config and TypeScript-specific rules
- Prettier for consistent formatting with no ESLint conflicts
- Editor configuration that works across VS Code and other editors
- Pre-commit hooks that enforce quality automatically
- Environment variable handling with type safety
- A feature-based project structure with barrel exports
- Documentation that helps new contributors get started

None of this code ships to users. None of it adds features. But all of it makes the project maintainable, the team productive, and the codebase professional.

This is the scaffolding. Now you can build on it.

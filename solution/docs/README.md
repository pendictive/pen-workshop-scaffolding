# Task Manager

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![Vite](https://img.shields.io/badge/Vite-6-purple)
![License](https://img.shields.io/badge/license-MIT-green)

A lightweight task management application built with TypeScript and Vite.

## Getting started

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10.0.0

### Installation

```bash
git clone https://github.com/pendictive/task-manager.git
cd task-manager
npm install
```

### Development

```bash
# Start the dev server on port 3000
npm run dev

# Run linting
npm run lint

# Fix lint issues automatically
npm run lint:fix

# Format code
npm run format

# Check formatting without writing
npm run format:check

# Build for production
npm run build

# Preview the production build
npm run preview
```

### Environment variables

Copy `.env.example` to `.env.local` and update the values:

```bash
cp .env.example .env.local
```

| Variable                     | Description              | Default                      |
|------------------------------|--------------------------|------------------------------|
| `VITE_API_URL`               | Backend API URL          | `http://localhost:8080/api`  |
| `VITE_APP_NAME`              | Application display name | `Task Manager`               |
| `VITE_MAX_TASKS`             | Max tasks per user       | `100`                        |
| `VITE_ENABLE_NOTIFICATIONS`  | Enable notifications     | `true`                       |

## Project structure

```
src/
  features/          Feature-based modules
    tasks/           Task management feature
      task-manager.ts
      task-renderer.ts
      index.ts       Barrel export
    auth/            Authentication/config feature
      config.ts
      index.ts
  lib/               Shared code
    types.ts         Type definitions
    utils.ts         Utility functions
    index.ts         Barrel export
  env.d.ts           Environment variable types
  main.ts            Application entry point
```

## Scripts reference

| Script          | Description                            |
|-----------------|----------------------------------------|
| `npm run dev`   | Start Vite dev server                  |
| `npm run build` | Type-check and build for production    |
| `npm run preview` | Preview the production build         |
| `npm run lint`  | Run ESLint                             |
| `npm run lint:fix` | Run ESLint with auto-fix            |
| `npm run format` | Format all files with Prettier        |
| `npm run format:check` | Check formatting without changes |

## Architecture decisions

- **Vite** for fast development and optimized builds
- **TypeScript strict mode** for maximum type safety
- **ESLint flat config** for modern, composable linting
- **Prettier** for consistent code formatting
- **Husky + lint-staged** to enforce quality on every commit
- **Feature-based folder structure** for scalable organization

## License

MIT

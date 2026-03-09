# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React learning/training application designed specifically for backend programmers. It contains 16 interactive example modules demonstrating core React concepts from basics to advanced topics.

## Architecture

### Main App Structure ([App.jsx](src/App.jsx))

- **Navigation Framework**: Sidebar navigation with three sections (基础篇/进阶篇/高级篇)
- **Lazy Loading**: All example components are lazy-loaded for better performance
- **Dynamic Rendering**: `selectedId` state controls which example is displayed
- **Suspense Boundary**: Wraps lazy-loaded components with fallback loading UI

### Example Modules Pattern

Each example file in `src/examples/` follows a consistent structure:
- Multiple sub-components demonstrating specific patterns
- Detailed Chinese comments with backend-programmer analogies
- JSDoc comments for props documentation
- Tips/best practices sections at the end

### Naming Convention

- Example files use numbered Chinese names (e.g., `01-JSX基础.jsx`, `02-组件与Props.jsx`)
- Component names use English but may include Chinese for educational clarity

## Development Commands

```bash
# Start dev server (default port: 5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## ESLint Configuration

Key rule in [eslint.config.js](eslint.config.js):
- `no-unused-vars` ignores variables matching `^[A-Z_]` pattern (React components conventionally start with uppercase)

## Common Issues

### JSX Expression Parsing

When writing code examples in JSX that should display as text (not execute), wrap in string literals:
```jsx
// Bad: {condition && <Component />} - throws "condition is not defined"
// Good: <code>{'condition && <Component />'}</code>
```

### Props in Documentation

JSDoc `@param` comments are for IDE hints only, not runtime type checking. Use default values or TypeScript for actual safety.

## Project Goals

This is an **educational project**. When making changes:
- Preserve the detailed Chinese explanations
- Maintain the backend-programmer analogies in comments
- Keep examples runnable and interactive
- Follow the established visual style (dark theme in [examples.css](src/examples.css))

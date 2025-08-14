# Frontend Starter Kit

A component library starter with Storybook, built on Inverted Triangle CSS architecture for organized, scalable frontend development.

## Features

- **Vue.js Components** with Storybook integration for development and documentation
- **Inverted Triangle CSS** architecture for organized specificity management
- **BEM-IT Naming** (BEM with Inverted Triangle namespaces)
- **Co-located Assets** - JS, CSS, and templates organized by component
- **Gulp Build System** with development tools and optimization
- **Figma Integration** - Convert Figma variables to SCSS automatically

## Architecture

### CSS Structure (Inverted Triangle)

```
00-settings/     # Global variables and config
01-design-tokens/# Colors, typography, spacing
02-tools/        # Mixins, functions, utilities
03-generic/      # Normalize, box-sizing, etc.
04-elements/     # Base HTML elements
05-layout/       # Layout patterns
06-utilities/    # Single-purpose utility classes
07-components/   # Specific UI components
08-helpers/      # Utility overrides
```

This structure ensures CSS specificity increases as you move down the triangle, making the cascade predictable and maintainable.

### BEM-IT Naming Convention

Components use BEM (Block Element Modifier) with IT namespace prefixes:

- `c-card` (Component)
- `u-margin-top` (Utility)
- `l-grid` (Layout)
- `h-color` (Helper functions with importants)

This immediately identifies which layer a class belongs to and its purpose.

### Component Organization

Each component contains all related files in one directory:

```
component-name/
├── _index.scss      # Styles
├── index.js         # JavaScript
├── view.vue         # Vue template
└── stories/         # Storybook stories
    └── component.stories.js
```

## Getting Started

```bash
npm install

# Development with file watching
npm run watch

# Storybook development
npm run storybook

# Build for production
npm run build
```

## Figma Integration

Import Figma design tokens as SCSS variables:

1. Export variables from Figma using the variables2json plugin
2. Place JSON file in project root
3. Run `npm run import-vars`

Generated SCSS lists are created in `testvars/` for use across components.

## Tooling

- **Gulp** - Build automation and asset processing
- **Storybook** - Component development and documentation
- **PostCSS** - CSS processing and optimization
- **ESLint/Stylelint** - Code quality and formatting

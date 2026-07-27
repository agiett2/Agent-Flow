# Run React Project in different port
npm run dev -- --port portNumber
npm run dev -- --port 4200

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

# Prompt

Task: Create a TSX template for a modern, system-adaptive (Light/ Dark) chat UI using React and Tailwind CSS. The layout should be a full-screen, single-column chat window with large rounded corners.

Key features:

Framework: Use React Functional Components and manage state with a custom hook useChat (handling history, loading, error, message). Use standard JavaScript •map() for lists and conditional rendering (&&).

Theme Behavior: Automatically detect system preference (prefers-color-scheme).

Light Mode: Clean off-white background (bg-gray-50) with dark text.

Dark Mode: Very dark background (dark: bg-gray-900) with light text.

Implementation: Use Tailwind's dark: prefix for all color-dependent classes.

Header: Include a teal chat icon (bi-chat-dots-fill), a main title
"Technyks AI Chat", and a subtitle "Your AI assistant". Background should adapt (White in Light mode / Dark Gray in Dark mode).

Chat History:
Display a list of messages from the history state in a scrollable area.

User messages: Right-aligned with a Teal background and white text (consistent in both modes).

Bot messages: Left-aligned. Use bg-gray-200 (Light Mode) or dark: bg-gray-800 (Dark Mode).
Show a pulsing "Bot is typing... " indicator on the left when loading is true, followed by a skeleton text loader.

Display a "Start the conversation" message when history is empty.

Ensure the design works on all device sizes.

Input Form: 

A rounded text input field bound to the message state. Input backgrond should adapt (White vs Dark Gray).

A circular. teal send button with a paper plane icon. 

The form should be vissually and functionally disabled when loading is true.

Note:
Tailwind CSS and Bootstrap Icons are already integrated.
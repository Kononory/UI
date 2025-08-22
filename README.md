# AI Chat Interface - Re*skill Style

A modern AI chat interface built with React, TypeScript, and Tailwind CSS that matches the Re*skill design system. Features a dark theme, prompt suggestions, and recent conversations section.

## Features

- **Dark Theme**: Modern black background with gray accents
- **Navigation Header**: Complete header with Re*skill branding and navigation links
- **Chat Input**: Central chat input with model selector (ChatGPT-4o-mini)
- **Prompt Cards**: 6 suggestion cards for common AI tasks:
  - Create an image
  - Give advice
  - Generate ideas
  - Summarize text
  - Analyze data
  - Translate text
- **Recent Conversations**: List of recent chat sessions with timestamps
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Lucide React (for icons)
- Vite (build tool)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Component Structure

- `ai-chat-interface.tsx` - Main component with all UI elements
- `src/main.tsx` - React entry point
- `src/index.css` - Global styles and Tailwind imports
- `tailwind.config.js` - Tailwind configuration
- `vite.config.ts` - Vite build configuration

The interface closely matches the design shown in the reference image, including:
- Re*skill logo and branding
- Navigation with Home, Courses, Prompts, AI Chat, and Profile
- Central "What can I help with?" heading
- Chat input with plus button and model selector
- 3x2 grid of prompt suggestion cards
- Recent conversations section with "See All" link
- Proper hover states and transitions throughout
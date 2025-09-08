# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is "ohanashi" (おはなし) - a Japanese fairy tale reading app built with React + TypeScript + Vite. The app provides voice narration of classic fairy tales optimized for young children using the Web Speech API with Kyoko voice.

## Development Commands

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build for production (runs TypeScript compilation then Vite build)
- `npm run lint` - Run ESLint on all files
- `npm run format` - Format code with Prettier
- `npm run preview` - Preview production build locally

## Architecture

### Tech Stack

- **Frontend**: React 19.1.1 with TypeScript
- **Build Tool**: Vite 7.1.2 with @vitejs/plugin-react-swc for fast refresh
- **Linting**: ESLint with TypeScript support and React-specific rules
- **Formatting**: Prettier for consistent code style
- **Voice Synthesis**: Web Speech API with Kyoko voice (Japanese)

### Application Features

- **Three Fairy Tales**: Cinderella, The Little Match Girl, The Little Mermaid
- **Child-Friendly Content**: Vocabulary and sentence structure optimized for kindergarten age
- **Mobile Optimized**: Responsive design for iPhone/iPad usage
- **Voice Narration**: Japanese text-to-speech using Kyoko voice
- **Safari Support**: Special handling for Safari browser compatibility

### Project Structure

- `src/` - Source code directory
  - `App.tsx` - Main application component with speech synthesis logic
  - `main.tsx` - Application entry point with React 19 createRoot
  - `index.css` & `App.css` - Styling with mobile-responsive design
- `.prettierrc` - Prettier configuration for code formatting

### Configuration Files

- `vite.config.ts` - Vite configuration with React SWC plugin
- `eslint.config.js` - ESLint configuration using flat config format
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` - TypeScript configurations
- `package.json` - Project dependencies and scripts

### Development Notes

- **Target Audience**: Designed for kindergarten-aged children
- **Vocabulary**: All content uses simple, child-friendly Japanese words
- **Voice Testing**: Test speech synthesis functionality on different browsers/devices
- **Mobile Focus**: Primary usage expected on iOS devices (iPhone/iPad)
- **Story Length**: Each fairy tale is approximately 2-3 minutes when read aloud

### Key Technical Features

- Web Speech API integration with error handling and Safari-specific workarounds
- Dynamic voice loading and Kyoko voice selection
- Reading progress indication with visual feedback
- Responsive button layout optimized for touch interaction
- Modern React patterns with hooks and TypeScript safety

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript + Vite project called "ohanashi" - a minimal React application setup using Vite for fast development and modern build tooling.

## Development Commands

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build for production (runs TypeScript compilation then Vite build)
- `npm run lint` - Run ESLint on all files
- `npm run preview` - Preview production build locally

## Architecture

### Tech Stack
- **Frontend**: React 19.1.1 with TypeScript
- **Build Tool**: Vite 7.1.2 with @vitejs/plugin-react-swc for fast refresh
- **Linting**: ESLint with TypeScript support and React-specific rules

### Project Structure
- `src/` - Source code directory
  - `App.tsx` - Main application component
  - `main.tsx` - Application entry point with React 19 createRoot
  - `index.css` & `App.css` - Styling files
  - `assets/` - Static assets (images, etc.)

### Configuration Files
- `vite.config.ts` - Vite configuration with React SWC plugin
- `eslint.config.js` - ESLint configuration using flat config format
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` - TypeScript configurations
- `package.json` - Project dependencies and scripts

### Key Features
- Hot Module Replacement (HMR) enabled for fast development
- ESLint configured with React Hooks and React Refresh rules
- TypeScript strict mode enabled
- Modern React 19 features (StrictMode, createRoot)
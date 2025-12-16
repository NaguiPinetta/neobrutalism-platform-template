# Product Specification: Neo-Brutalist Platform Template

## Overview
A reusable platform application template built with SvelteKit, TypeScript, TailwindCSS, and shadcn-svelte, featuring a neo-brutalist design system. This template serves as a foundation for SaaS dashboards, internal tools, AI platforms, and data-driven applications.

## Goals
- Provide a production-ready starting point for platform-style applications
- Implement a consistent neo-brutalist design system (thick borders, hard shadows, bold typography)
- Create a modular, extensible architecture
- Include all common platform pages (Dashboard, Users, Chat, Logs, Settings, etc.)
- Use mock data layer that can be easily replaced with real APIs

## User Experience Goals
- Fast navigation via sidebar and command palette (Ctrl+K)
- Clear visual hierarchy with bold typography
- Accessible design (visible focus rings, readable contrast)
- Responsive layout (sidebar collapses on mobile)
- Consistent brutal styling across all pages

## Core Features
1. **App Shell**: Persistent sidebar + header with breadcrumbs
2. **Command Palette**: Quick navigation (Ctrl+K)
3. **Theme Toggle**: Light/Dark mode with persistence
4. **Pages**: Dashboard, Users, Chat, Logs, Settings, Admin, Integrations, Data, Docs, Status
5. **Mock Data**: Realistic mock data for all modules
6. **Reusable Components**: BrutalCard, BrutalButton, DataTable, etc.

## Design Principles
- Thick borders (2-4px)
- Hard offset shadows (no blur)
- Bold typography with clear hierarchy
- High contrast but not eye-hurting
- Clean grid layouts with intentional offsets
- Obvious hover/active/focus states

## Success Criteria
- All routes render without errors
- TypeScript compilation passes
- Linting passes
- Consistent brutal styling throughout
- Mock data loads correctly
- Responsive design works on mobile
- Command palette functional
- Theme toggle works and persists


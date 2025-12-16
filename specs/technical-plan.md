# Technical Plan: Neo-Brutalist Platform Template

## Architecture Overview

### Tech Stack
- **Framework**: SvelteKit (latest)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Primitives**: shadcn-svelte
- **Icons**: lucide-svelte
- **State**: Svelte stores

### Project Structure
```
src/
├── routes/
│   ├── +layout.svelte          # Root layout with AppShell
│   ├── +page.svelte            # Redirect to /dashboard
│   ├── dashboard/
│   ├── users/
│   ├── chat/
│   ├── logs/
│   ├── settings/
│   ├── admin/
│   │   └── users/
│   ├── integrations/
│   ├── data/
│   ├── docs/
│   └── status/
├── lib/
│   ├── components/
│   │   ├── app-shell/
│   │   │   ├── AppShell.svelte
│   │   │   ├── Sidebar.svelte
│   │   │   ├── Header.svelte
│   │   │   └── CommandPalette.svelte
│   │   ├── brutal/
│   │   │   ├── BrutalCard.svelte
│   │   │   ├── BrutalButton.svelte
│   │   │   └── BrutalInput.svelte
│   │   ├── DataTable.svelte
│   │   ├── EmptyState.svelte
│   │   └── LoadingState.svelte
│   ├── ui/                      # shadcn-svelte components
│   ├── mock/
│   │   ├── users.ts
│   │   ├── logs.ts
│   │   ├── chat.ts
│   │   ├── integrations.ts
│   │   └── datasets.ts
│   ├── stores/
│   │   └── theme.ts
│   ├── types.ts
│   └── theme.ts                 # Design tokens
└── app.css
```

## Implementation Phases

### Phase 1: Project Setup
1. Initialize SvelteKit with TypeScript
2. Install and configure TailwindCSS
3. Install shadcn-svelte and add core components
4. Install lucide-svelte for icons
5. Set up project structure

### Phase 2: Theme System
1. Create `src/lib/ui/theme.ts` with design tokens:
   - Border widths (2px, 3px, 4px)
   - Shadow offsets (x, y values)
   - Spacing scale
   - Typography scale
   - Color tokens (light/dark)
2. Configure TailwindCSS with brutal utilities:
   - `brutal-border`, `brutal-shadow`, `brutal-card`, `brutal-button`, `brutal-input`
3. Create theme store for light/dark toggle
4. Add global CSS with theme variables

### Phase 3: App Shell
1. Create AppShell component with:
   - Sidebar navigation
   - Top header with breadcrumbs
   - Main content area
2. Implement responsive behavior (sidebar collapse)
3. Add command palette (Ctrl+K) with search
4. Create navigation config

### Phase 4: Core Components
1. BrutalCard: Card with thick border + offset shadow
2. BrutalButton: Button with brutal styling + states
3. BrutalInput: Input with thick border + focus ring
4. DataTable: Reusable table with sorting/filtering stubs
5. EmptyState & LoadingState components

### Phase 5: Mock Data Layer
1. Create TypeScript types in `src/lib/types.ts`
2. Create mock data modules:
   - users.ts (list of users with roles, status)
   - logs.ts (system logs with severity, timestamps)
   - chat.ts (threads and messages)
   - integrations.ts (integration cards)
   - datasets.ts (dataset metadata)

### Phase 6: Pages Implementation
1. Dashboard: Stat cards + recent activity
2. Users: Table + search + filter + details modal
3. Chat: 3-column layout (threads, messages, info)
4. Logs: Filterable table with severity/time filters
5. Settings: Tabs (General, Appearance, Security, Billing)
6. Admin/Users: Role management + invite modal
7. Integrations: Cards grid + connect modals
8. Data: Datasets list + upload modal + schema preview
9. Docs & Status: Placeholder pages

### Phase 7: Polish & Quality
1. Add README with usage docs
2. Ensure TypeScript passes
3. Run linter and fix issues
4. Test responsive design
5. Verify theme toggle persistence
6. Test command palette

## Data Flow
- Pages use `+page.ts` load functions
- Load functions import from `src/lib/mock/*`
- Components receive data via props
- Theme state managed via Svelte store
- Navigation state in AppShell

## Styling Approach
- Use TailwindCSS utility classes
- Apply brutal utilities consistently
- Avoid one-off styling
- Use theme tokens for spacing/colors
- Ensure accessibility (focus rings, contrast)

## Testing Strategy
- Manual testing of all routes
- TypeScript type checking
- Linting
- Responsive design testing
- Theme toggle testing


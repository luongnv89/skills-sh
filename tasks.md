# Implementation Plan: Skills.sh
**Source PRD:** prd.md
**Date:** May 7, 2026

---

## Overview

This implementation plan rebuilds skills.sh with Vite + React + shadcn/ui + Tailwind CSS while preserving the terminal/hacker aesthetic. The phased approach ships a usable landing page first, then adds search/CTA, skills grid, and deploys to GitHub Pages. Target metrics: LCP ≤1.2s, page weight ≤200KB, ≤15 requests.

---

## Phase 1: Project Setup

Initialize the Vite + React project with shadcn/ui and Tailwind CSS. Configure build output and GitHub Pages deployment.

### Task 1.1: Initialize Vite + React + Tailwind

**Scope:** Create new Vite project with React + TypeScript, install and configure Tailwind CSS.

**Outputs:**
- `package.json` with dependencies
- `vite.config.ts` configured
- `tailwind.config.js` and `postcss.config.js`
- Project folder structure

**Acceptance Criteria:**
- `npm run dev` starts local dev server on port 5173
- Tailwind CSS classes compile correctly

**Assets Needed:**
- [Create] Project scaffold from scratch

### Task 1.2: Install and Configure shadcn/ui

**Scope:** Set up shadcn/ui with CLI, configure dark mode and theme matching terminal aesthetic.

**Outputs:**
- `components.json` configured
- Utility functions (`lib/utils.ts`)
- Base components installed

**Acceptance Criteria:**
- shadcn/ui CLI functional
- Dark theme configured as default

**Assets Needed:**
- [Create] shadcn/ui setup

### Task 1.3: Configure GitHub Pages Build

**Scope:** Configure Vite for GitHub Pages deployment with proper base path and SPA routing fallback.

**Outputs:**
- `vite.config.ts` with base path and build settings
- `dist/` folder configured for GitHub Pages

**Acceptance Criteria:**
- `npm run build` outputs to `dist/` with correct base path
- Static files work when served from subdirectory

**Assets Needed:**
- [Create] Build configuration

### Task 1.4: Set Up Project Structure

**Scope:** Create component folders, routing setup, and base layout structure.

**Outputs:**
- `src/components/` organized by feature
- `src/pages/` for routes
- `src/lib/` for utilities

**Acceptance Criteria:**
- Folder structure follows best practices
- Routing ready for expansion

**Assets Needed:**
- [Create] Project structure

---

## Phase 2: Landing Page with Terminal Aesthetic

Build the hero section with terminal aesthetic, ASCII art logo preservation, and responsive layout.

### Task 2.1: Base Layout and Navigation

**Scope:** Create the main layout component with persistent header/navigation.

**Outputs:**
- `src/components/layout/Header.tsx`
- `src/components/layout/Footer.tsx`
- `src/App.tsx` with layout wrapper

**Acceptance Criteria:**
- Header visible on all pages
- Navigation links functional
- Footer with copyright

**Assets Needed:**
- [Collect] Brand colors (#0a0a0a background, #fafafa text, #a3a3a3 muted)
- [Collect] Typography (Fira Mono for ASCII, Geist for UI)

### Task 2.2: Hero Section with Terminal Aesthetic

**Scope:** Build hero with ASCII art logo, headline, subtext, and terminal-styled container.

**Outputs:**
- `src/components/sections/Hero.tsx`

**Acceptance Criteria:**
- ASCII art logo preserved from original
- Dark terminal-style container
- Headline: "AI Agent Skills Directory" or similar
- Subtext explaining site purpose

**Assets Needed:**
- [Collect] ASCII art logo from original site
- [Collect] Brand colors and typography

### Task 2.3: Dark Mode Styling

**Scope:** Ensure full dark mode implementation matching terminal aesthetic.

**Outputs:**
- Tailwind theme configuration for dark mode
- Global CSS with terminal colors

**Acceptance Criteria:**
- Site defaults to dark mode
- Colors match: background #0a0a0a, foreground #fafafa, muted #a3a3a3
- Monospace font applied to appropriate elements

**Assets Needed:**
- [Collect] Color palette from original site

### Task 2.4: Responsive Layout

**Scope:** Ensure landing page works on mobile, tablet, and desktop.

**Outputs:**
- Responsive Hero component
- Mobile-friendly navigation

**Acceptance Criteria:**
- Mobile: hamburger menu, stacked layout
- Desktop: full nav, side-by-side where appropriate

**Assets Needed:**
- [Create] Responsive breakpoints

---

## Phase 3: Search and CTA

Implement the prominent CTA button and move search to header for immediate visibility.

### Task 3.1: Primary CTA Button

**Scope:** Add "Explore Skills" or "Get Started" CTA button in hero section, above the fold.

**Outputs:**
- Updated `Hero.tsx` with CTA button
- Button styling matching terminal theme

**Acceptance Criteria:**
- CTA visible without scrolling
- Button has hover state
- Click navigates to skills section

**Assets Needed:**
- [Create] CTA button copy and styling

### Task 3.2: Search in Header

**Scope:** Relocate search to persistent header with keyboard shortcut hint (⌘K).

**Outputs:**
- `src/components/search/SearchBar.tsx`
- Header integration

**Acceptance Criteria:**
- Search always visible in header
- Keyboard shortcut (⌘K / Ctrl+K) triggers focus
- Search input styled to match terminal theme

**Assets Needed:**
- [Collect] Search functionality requirements

### Task 3.3: Search Functionality

**Scope:** Implement client-side search filtering through skills.

**Outputs:**
- Search logic in `SearchBar.tsx`
- Real-time filtering of skills

**Acceptance Criteria:**
- Search filters skills by name/description
- Results update instantly
- Empty state handled

**Assets Needed:**
- [Create] Search filter logic

### Task 3.4: Welcome Message

**Scope:** Add 1-2 sentence welcome message in hero explaining site purpose.

**Outputs:**
- Updated Hero component with welcome text

**Acceptance Criteria:**
- "Browse and discover AI agent skills" message present
- Improves comprehension for first-time visitors

**Assets Needed:**
- [Create] Welcome copy

---

## Phase 4: Skills Grid and Components

Build the skills directory display with grid layout, skill cards, and filtering.

### Task 4.1: Skills Data Structure

**Scope:** Create TypeScript interfaces and sample data for skills.

**Outputs:**
- `src/types/skills.ts`
- `src/data/skills.ts` with sample skills

**Acceptance Criteria:**
- Skill interface includes: name, description, category, tags
- Sample data reflects real skills from original site

**Assets Needed:**
- [Collect] Skill data from original site

### Task 4.2: Skills Grid Component

**Scope:** Build responsive grid to display skills.

**Outputs:**
- `src/components/skills/SkillsGrid.tsx`

**Acceptance Criteria:**
- Responsive grid (1 col mobile, 2 col tablet, 3-4 col desktop)
- Cards render correctly
- Loading state handled

**Assets Needed:**
- [Create] Grid layout

### Task 4.3: Skill Card Component

**Scope:** Create individual skill card with terminal-styled design.

**Outputs:**
- `src/components/skills/SkillCard.tsx`

**Acceptance Criteria:**
- Shows skill name, description, category
- Hover state with visual feedback
- Links to skill detail (or external)

**Assets Needed:**
- [Create] Card design

### Task 4.4: Category/Filter Sidebar

**Scope:** Add category filtering sidebar or tabs.

**Outputs:**
- `src/components/filters/CategoryFilter.tsx`

**Acceptance Criteria:**
- Filter by category works
- Active state visible
- "All" option to clear filters

**Assets Needed:**
- [Create] Filter UI

### Task 4.5: Skill List View (Optional Enhancement)

**Scope:** Alternative list view for skills with more detail.

**Outputs:**
- `src/components/skills/SkillsList.tsx`

**Acceptance Criteria:**
- Toggle between grid/list views
- List shows more metadata per skill

**Assets Needed:**
- [Create] List layout

---

## Phase 5: GitHub Pages Deployment

Configure and deploy to GitHub Pages with CI/CD.

### Task 5.1: Repository Setup

**Scope:** Initialize git repo, create GitHub repo, configure remote.

**Outputs:**
- Git repository initialized
- GitHub remote configured
- .gitignore configured

**Acceptance Criteria:**
- `git remote -v` shows correct origin
- .gitignore excludes node_modules, dist

**Assets Needed:**
- [Create] Git repository

### Task 5.2: GitHub Actions Workflow

**Scope:** Create GitHub Actions workflow for automated build and deploy.

**Outputs:**
- `.github/workflows/deploy.yml`

**Acceptance Criteria:**
- Triggers on push to main
- Builds and deploys to GitHub Pages
- Handles base path correctly

**Assets Needed:**
- [Create] CI/CD workflow

### Task 5.3: GitHub Pages Configuration

**Scope:** Configure GitHub Pages in repository settings.

**Outputs:**
- GitHub Pages settings documented

**Acceptance Criteria:**
- Source set to GitHub Actions
- Custom domain (optional) configured

**Assets Needed:**
- [Create] Deployment configuration

### Task 5.4: Production Build Verification

**Scope:** Verify production build works and meets metrics.

**Outputs:**
- Build output in `dist/`
- Lighthouse verification (optional)

**Acceptance Criteria:**
- `npm run build` succeeds
- `dist/` contains static files
- No console errors

**Assets Needed:**
- [Create] Build verification

---

## Asset Summary

| Asset | Source | Action |
|-------|--------|--------|
| ASCII art logo | Original site | Collect |
| Brand colors (#0a0a0a, #fafafa, #a3a3a3) | Original site | Collect |
| Fira Mono font | Original site | Collect |
| Skill data | Original site | Collect |
| CTA button copy | Improvement proposal | Create |
| Search functionality | Generated | Create |
| GitHub Actions workflow | Generated | Create |
| All React components | Generated | Create |

---

## Deployment

1. Push to GitHub repository: `git push -u origin main`
2. GitHub Actions automatically builds and deploys
3. Verify at `https://<user>.github.io/<repo>/`
4. Test all pages and features in production

---

## Acceptance Criteria Summary

| Metric | Target |
|--------|--------|
| LCP | ≤ 1.2s |
| Page Weight | ≤ 200KB |
| Request Count | ≤ 15 |
| SEO Score | ≥ 90 |
| CTA Visibility | Above fold |
| Search Accessibility | Always visible in header |

---

*This plan is derived from the approved improvement proposal. Actual task scope may need adjustment during implementation.*
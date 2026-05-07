# Improvement Proposal: Skills.sh
**Source URL:** https://skills.sh
**Date:** May 7, 2026
**Version:** 1.0

---

## Executive Summary

This proposal rebuilds the skills.sh directory website with Vite + React + shadcn/ui + Tailwind CSS to improve user experience while preserving its distinctive terminal/hacker aesthetic. Key improvements include adding a prominent call-to-action for first-time visitors and relocating search for immediate visibility. The rebuild targets GitHub Pages deployment for simplified hosting.

---

## Current State

- **Category:** AI agent skills directory (app store for AI capabilities)
- **Audience:** Developers and technical users
- **Performance:** LCP ~1.8s, 420KB page weight, 38 requests
- **SEO Score:** 92/100 — excellent
- **Security:** HTTPS enabled
- **Style:** Terminal aesthetic with ASCII art logo, dark mode, Fira Mono + Geist fonts
- **UI Friction:** Search buried below fold, no clear CTA for new visitors

---

## Proposed Improvements

### UI/UX Improvements

#### Change 1: Add Prominent CTA Button

**What:** Replace the current hero section with a centered layout featuring a clear headline, subtext explaining the site value, and primary CTA button ("Explore Skills" or "Get Started") positioned above the fold.

**Why:** First-time visitors have no clear starting point. The current design buries the primary action (browsing skills) behind a scroll of ASCII art and content sections. Phase 1 analysis confirms "no prominent CTA for first-time users" as a friction point.

**Expected Value:** Estimated +20–30% improvement in exploration rate. Users can immediately understand the site's purpose and take action without scrolling.

---

#### Change 2: Move Search to Header

**What:** Relocate the search bar from its current buried position to a persistent header bar that remains visible during scroll. Include keyboard shortcut hint (⌘K) to indicate instant search availability.

**Why:** Users seeking specific skills must scroll to find the search interface. Phase 1 identifies "search requires scrolling" as a friction point. Relocating to header provides constant access.

**Expected Value:** Estimated +15–25% reduction in time-to-first-interaction for search-focused users.

---

#### Change 3: Add Welcome Message

**What:** Include a brief 1–2 sentence welcome message in the hero section explaining: "Browse and discover AI agent skills. Find capabilities for your AI assistant."

**Why:** The current hero relies solely on ASCII art, which may be confusing for first-time visitors without context. A brief explanation improves comprehension.

**Expected Value:** Reduced bounce rate from confused visitors.

---

### Performance Improvements

#### Change 4: Optimize Build with Vite

**What:** Migrate from Next.js/Turbopack to Vite + React for faster dev builds and optimized production bundles. Enable code splitting and tree-shaking.

**Why:** Current Next.js build produces multiple JS chunks (~38 requests). Vite provides faster HMR and optimized static output suitable for GitHub Pages.

**Expected Value:** Target LCP ≤ 1.2s (-33% improvement), page weight ≤ 200KB (-52%), request count ≤ 15.

---

#### Change 5: Optimize Fonts

**What:** Use local font subsetting and preload critical font weights. Consider self-hosting Fira Mono rather than CDN.

**Why:** Font loading contributes to LCP delay. Self-hosting reduces DNS lookups.

**Expected Value:** Reduced first contentful paint by ~200ms.

---

### SEO Improvements

#### Change 6: Maintain Strong SEO Foundation

**What:** Preserve existing SEO strengths: title, meta description, heading structure, structured data, robots.txt, and sitemap. Minor improvement to h2 heading distribution.

**Why:** Current SEO score is 92/100. Only minor heading structure refinement needed.

**Expected Value:** Maintain SEO ≥ 90/100.

---

### Style Enhancements

#### Change 7: Preserve Terminal Aesthetic

**What:** Retain ASCII art logo, dark mode, monospace typography (Fira Mono), and minimalist gray accent palette. Apply shadcn/ui components styled to match the terminal theme.

**Why:** The distinctive hacker/terminal aesthetic is a key brand differentiator. Phase 1 confirms this as working well.

**Expected Value:** Maintained brand recognition and distinctive visual identity.

---

#### Change 8: Enable GitHub Pages Deployment

**What:** Configure Vite build output for GitHub Pages (`dist/` folder, base path configuration, SPA routing fallback for React Router).

**Why:** Current Next.js deployment is complex. Vite produces static files directly deployable to GitHub Pages at no cost.

**Expected Value:** Simplified deployment, zero hosting cost.

---

## Metrics Summary

| Metric | Current | Target | Delta |
|--------|---------|--------|-------|
| LCP | 1.8s | ≤ 1.2s | -33% |
| Page Weight | 420 KB | ≤ 200 KB | -52% |
| Request Count | 38 | ≤ 15 | -61% |
| SEO Score | 92/100 | ≥ 90/100 | maintained |
| CTA Visibility | below fold | above fold | 100% improvement |
| Search Accessibility | scroll required | always visible | 100% improvement |

---

## Next Steps

Upon approval, this PRD feeds into `tasks.md` for phased implementation:
- Phase 1: Project setup (Vite + React + shadcn/ui + Tailwind CSS)
- Phase 2: UI components with terminal styling
- Phase 3: Search and CTA improvements
- Phase 4: Performance optimization
- Phase 5: GitHub Pages deployment

---

*This proposal is based on analysis of a single crawl of the source site. Actual improvements may vary based on implementation decisions.*
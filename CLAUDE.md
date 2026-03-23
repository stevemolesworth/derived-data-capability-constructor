# DDCC — Derived Data Capability Constructor

## Current State
- Version: 0.1 prototype
- Last updated: 2026-03-20
- Stack: Next.js 14, React 18, Tailwind CSS (custom design tokens)

## What This Is
An internal tool for Diligent product teams to build, configure, and publish AI-powered GRC insight widgets — called "derived data capabilities" — into Diligent products.

Each capability answers three questions for client users:
1. **How am I doing?** — health score, trend, peer comparison
2. **What can I improve?** — prioritised actions (impact vs effort)
3. **How do I do those things?** — step-by-step guidance, Diligent automation

## Who It's For
Internal Diligent product teams (PMs, engineers) adding derived data capabilities to products like Policy Manager, Boards, Entity Management, etc.

## App Architecture

```
app/
  page.tsx               # Main page (client component) — state + routing
  layout.tsx             # App shell, metadata
  globals.css            # Design tokens, base styles
  types.ts               # All TypeScript types + mock data + helpers
  components/
    Dashboard.tsx         # Capability list + stats
    Wizard.tsx            # 6-step wizard shell + nav
    WidgetPreview.tsx     # Live widget preview (used in step 5)
    steps/
      Step1Basics.tsx     # Name, product selection
      Step2DataSources.tsx # Scope + source selection
      Step3Prompt.tsx     # Draft prompt + AI refinement simulation
      Step4TestRun.tsx    # Test run + output preview
      Step5WidgetConfig.tsx # Config + live preview
      Step6Publish.tsx    # Review, publish, embed code
```

## Wizard Flow (6 steps)
1. **Basics** — name, auto-generated ID, product selection
2. **Data sources** — scope (product vs global), source (client vs ecosystem)
3. **Define the job** — draft prompt → AI refinement → approve
4. **Test & review** — run test, see mock GRC output (3 sections)
5. **Widget config** — type, size, execution mode, display options (live preview)
6. **Publish** — summary, publish, embed code, analytics

## Key Decisions Made
- **Prompt refinement is the hero feature** — typewriter animation, side-by-side layout
- **Session state in React** — capabilities persist in memory during the session; saved to state on "Save draft" / publish
- **Mock data pre-loaded** — two sample capabilities shown on dashboard
- **No external dependencies** — pure Next.js + Tailwind, inline styles for components
- **"Diligent Ecosystem"** — working name for the wider client benchmark data pool

## Known Issues / TODOs
- [ ] Can a capability exist across multiple products? (flagged in Step 1 UI)
- [ ] "Diligent Ecosystem" needs a better client-facing name
- [ ] No persistence beyond session (would need backend/DB)
- [ ] Task management integration not yet scoped
- [ ] Multi-product capability support planned for future

## Next Steps
- [ ] Wire up real Claude API for actual prompt refinement (Step 3)
- [ ] Add backend persistence (capabilities log, audit trail)
- [ ] Add activity log viewer (timestamped widget run history)
- [ ] Add user management / team ownership of capabilities
- [ ] Explore multi-product capability assignment

## Build History

### Session 1 — 2026-03-20
**What was built:**
- Full 6-step wizard prototype
- Dashboard with capability list and stats
- Prompt refinement simulation with typewriter animation
- Live widget preview (updates in real time as config changes)
- Mock GRC test output with expandable action details
- Embed code generation
- Mock analytics display
- Two pre-seeded example capabilities

**Decisions made:**
- Chose inline styles over Tailwind for components (more control over dynamic values)
- CSS custom properties in globals.css for consistent design tokens
- Capability state managed at page level, passed as props to keep components pure

# Design Guidelines: TypographicAI - Linguistic Precision Word Processor

## Design Approach Documentation

**Selected Approach**: Hybrid - Reference-based (Notion + Poe) with Material Design System foundations

**Justification**: This application is productivity-focused with complex data visualization (metrics, heat-maps, similarity scores) requiring Material Design's systematic approach, while the block editor and conversational AI need Notion/Poe's refined interaction patterns.

**Key Design Principles**:
1. **Linguistic Clarity First**: Every UI element serves measurable communication - visual noise reduces intent accuracy
2. **Progressive Disclosure**: Advanced typography and precision tools hidden until needed; slash commands reveal capabilities
3. **Trust Through Transparency**: Metrics (cosine similarity, grade level, fluff %) always visible but unobtrusive
4. **Notion-grade Fluidity**: Block manipulation feels physical - drag, hover, transform without friction

---

## Core Design Elements

### A. Typography System

**Font Families**:
- **Interface**: Inter (400, 500, 600) - Notion's choice for UI clarity at small sizes
- **Document Body**: System font stack with user-selectable upgrades (Georgia, Merriweather, EB Garamond for serif; Lato, Source Sans for sans)
- **Monospace**: JetBrains Mono for code blocks and metrics
- **Variable Font Showcase**: Recursive for demonstrating kerning/tracking controls in real-time

**Hierarchy**:
- Document Title: 32px/40px, font-weight 600
- H1 blocks: 24px/32px, font-weight 600
- H2 blocks: 20px/28px, font-weight 600
- H3 blocks: 18px/26px, font-weight 600
- Body text: 16px/26px (1.625 line-height for readability), font-weight 400
- UI labels: 14px/20px, font-weight 500
- Metrics badges: 12px/16px, font-weight 500, letter-spacing 0.02em
- Chat messages: 15px/24px for conversational flow

**Advanced Controls Panel** (toggleable sidebar):
- Live kerning slider with numeric input (-50 to +50)
- Leading controls with visual guide lines
- Ligature toggles with before/after preview
- Variable font axes (weight, width, slant) when applicable

---

### B. Layout System

**Spacing Primitives**: Tailwind units **2, 4, 6, 8, 12, 16** for consistency

**Core Layout Structure**:
```
[Sidebar: 280px] [Main Editor: flex-1] [AI Drawer: 400px, slide-in]
```

**Sidebar** (Notion-inspired):
- py-4 vertical rhythm
- Nested pages with 16px indent per level
- Workspace switcher at top (h-12)
- Search bar (h-10) with ⌘K hint
- Collapsible sections with smooth transitions

**Main Editor Canvas**:
- max-w-3xl centered (optimal 680px prose width)
- px-12 breathing room on desktop, px-6 mobile
- pt-16 top padding for title prominence
- Block spacing: mb-2 between paragraphs, mb-6 between headings

**AI Chat Drawer** (Poe-inspired):
- Slides from right, overlay on mobile
- Sticky input at bottom (h-20 with padding)
- Messages in chat bubbles: user (ml-12 max-w-sm), AI (mr-12 max-w-sm)
- Scroll area with fade gradient at top

**Command Palette** (⌘K):
- Fixed centered overlay (max-w-2xl)
- Grouped results: Blocks, AI Commands, Pages, Templates
- Keyboard navigation indicators (subtle arrow icons)

**Metrics Dashboard** (bottom toolbar):
- Sticky bottom-0, h-16
- Six metric pills: Intent Similarity, Lexical Density, Polysemy, Grade Level, Citations, Inclusive Pass
- Traffic-light system: green (on-target), amber (needs attention), red (critical)
- Hover expands to detailed breakdown

---

### C. Component Library

**Block Components**:
- **Block Container**: Rounded corners (rounded-md), hover ring (ring-2), drag handle appears on hover (opacity-0 → opacity-100)
- **Slash Command Menu**: Floating below cursor, max-h-80 scrollable, grouped by category with dividers (border-t)
- **Block Transform Menu**: Popover anchored to block, six icons (Rewrite, Expand, Summarize, Tone, Translate, Delete) with labels

**Typography Controls Panel**:
- Tabbed interface: Font, Spacing, Advanced
- Range sliders with numeric inputs side-by-side
- Live preview window showing "The quick brown fox..." with applied changes
- Favorite presets dropdown (Modern, Classic, Academic, Creative)

**Linguistic Precision Widgets**:
- **Intent Dial**: Segmented control with four stops, draggable handle, real-time similarity % badge
- **Ambiguity Heat-map Overlay**: Semi-transparent amber highlights (bg-amber-200/30), tooltip on hover with sense options
- **Grade Level Scope**: Number input with +/- steppers, current vs target indicator
- **Conciseness Badge**: Inline pill next to paragraph, expandable diff viewer (split-pane: original | optimized)
- **Inclusive Language Chip**: Amber underline (decoration-amber-400), sidebar with alternatives and COCA frequency bars

**AI Chat Interface**:
- User bubble: Rounded-r-xl rounded-tl-xl, subtle shadow
- AI bubble: Rounded-l-xl rounded-tr-xl, distinct treatment
- Typing indicator: Three animated dots
- Suggestion pills above input for common commands ("/rewrite", "/cite this")

**Navigation & Actions**:
- **Primary Button**: Rounded-lg, px-4 py-2, font-weight 500 (for "Export", "Save Template")
- **Secondary Button**: Ghost style with hover background
- **Icon Buttons**: 32px × 32px touch targets, rounded-md
- **Sidebar Items**: pl-3 py-1.5, hover background, nested items pl-6

**Modals & Overlays**:
- Export dialog: max-w-lg with format selector (radio group), fidelity preview (side-by-side), and typography preservation checklist
- Settings modal: Tabbed (General, AI, Typography, Privacy), max-w-3xl
- Version history: Timeline on left (w-48), diff viewer on right

---

### D. Interaction Patterns

**Block Manipulation**:
- Hover reveals drag handle (left edge) and transform menu (right edge)
- Drag provides ghost preview with insertion line indicator
- Keyboard: Tab/Shift+Tab for indent/outdent, ⌘⇧↑/↓ for move

**AI Integration Points**:
- Ghost text appears in reduced opacity (user-controlled 20-100%)
- Accept: Tab or click, Reject: Esc or dismiss icon
- Inline commands: Select text → "+" icon → quick menu (Rewrite, Shorten, Formalize)

**Linguistic Precision Feedback**:
- Non-intrusive badges that expand on click/hover
- Metrics update in real-time (debounced 500ms) as user types
- Red underlines for grade-level violations, amber for ambiguity, green for citations

**Voice Transcription**:
- Floating microphone button (bottom-right when drawer closed)
- Waveform visualization during recording
- Processing state with spinner, then auto-inserts as blocks with edit mode active

**Command Palette Flow**:
- ⌘K opens, fuzzy search instant
- Up/Down navigate, Enter executes, Esc closes
- Recent commands pinned at top
- AI commands show preview of what they'll do

---

### E. Responsive Strategy

**Desktop (≥1024px)**:
- Three-column layout (sidebar | editor | drawer)
- Metrics dashboard always visible
- Typography panel in sidebar, collapsible

**Tablet (768-1023px)**:
- Sidebar collapses to hamburger icon
- Drawer slides over editor
- Metrics condense to icon badges with popover details

**Mobile (≤767px)**:
- Full-screen editor with bottom nav (Pages, AI, Metrics)
- Typography controls in modal
- Command palette takes full screen
- Blocks stack with generous touch targets (min-h-12)

---

### F. Animation Strategy

**Essential Animations Only**:
- Sidebar collapse/expand: 200ms ease-in-out
- Block drag: Smooth follow with 100ms lag
- Command palette: 150ms fade + scale (0.95 → 1)
- Metrics update: Number counter with easing
- Drawer slide: 250ms cubic-bezier(0.4, 0, 0.2, 1)

**Micro-interactions**:
- Button press: Scale 0.98 on active
- Toast notifications: Slide from bottom-right (300ms)
- Loading states: Skeleton screens, not spinners

---

### G. Accessibility Commitments

- All interactive elements ≥44px touch targets
- Keyboard navigation for every operation (documented shortcuts overlay via ⌘/)
- ARIA labels on all icon buttons
- Screen reader announcements for AI suggestions and metrics changes
- Focus indicators with 3px ring offset
- Reduced motion respected (prefers-reduced-motion)

---

### H. Professional Polish

**Empty States**:
- New document: Subtle placeholder "Type / for commands" with animated sparkle
- No pages: Illustrated onboarding with "Create your first page" CTA
- Zero metrics: "Start writing to see linguistic precision data"

**Error Handling**:
- API failures: Inline retry button with helpful message
- Offline mode: Banner with local-only features highlighted
- Citation lookup fails: Shows confidence % with "manual verification recommended" chip

**Loading States**:
- Document load: Progressive content reveal (title → body → sidebar)
- AI processing: Subtle progress bar in chat bubble
- Export generation: Modal with percentage and time estimate

This design framework creates a **professional, Notion-quality interface** where linguistic precision tools enhance rather than interrupt the writing flow, with every pixel serving measurable communication clarity.
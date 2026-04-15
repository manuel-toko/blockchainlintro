# Design System: Blockchain + DPP Teaching System

## 1. Visual Theme & Atmosphere
This interface should feel like a dark editorial presentation surface rather than a dashboard. The primary reference is Apple-style calmness: large quiet planes, restrained shadows, almost no visible borders, and hierarchy driven by type, spacing, and contrast. Supporting references are Linear for dense workbench organization and Superhuman for lightweight chrome.

The app is presentation-first. Every page should read like a designed thesis spread with one dominant idea, one primary workspace, and a small number of supporting signals. The interface should never feel like stacked cards floating above the background.

## 2. Color Palette & Roles
- Obsidian Black `#0B0B0B`: full-page base background, used behind all content and particles.
- Charcoal Stage `#121212`: main content stage and chapter canvas.
- Deep Shelf `#1A1A1A`: section-level surfaces and denser module shelves.
- Media Obsidian `#1C1C1E`: image frames, technical zones, and high-contrast media holders.
- Focus Green `#1DB954`: active states, progress, selected rows, and primary action emphasis.
- Soft Mint `#C8FFD9`: supportive green-tinted labels and active technical highlights.
- Primary White `#FFFFFF`: display titles and high-priority text.
- Silver Label `#B8B8BE`: summary text, support text, and secondary UI labels.
- Muted Slate `#6E6E73`: tertiary metadata and structural labels.
- Semantic Green `#34D399`: success or valid state.
- Semantic Rose `#FB7185`: denied or invalid state.

## 3. Typography Rules
- Display/headings: SF Pro Display style system stack with bold to extra-bold weight, large scale, and slightly relaxed tracking for projector readability.
- Body copy: SF Pro Text / system sans style stack with generous line-height and no cramped paragraph blocks.
- Technical data: SF Mono style stack for hashes, signatures, keys, and compact identifiers.
- Minimum principle: no critical teaching copy should read like small dashboard microtext. Body text must stay presentation-safe by default.

## 4. Component Stylings
- Shell/Header: matte dark surfaces with very soft shadows and minimal borders. The header should feel integrated into the page plane, not like a floating glass widget.
- Navigation Rail: narrow left rail by default, expanding into a unified drawer plane. Rows over cards; active state uses a green inset line or glow, not thick borders.
- Content Sections: broad dark shelves with subtle contrast shifts. Routine explanation content should use dividers, strips, and rows rather than stacked cards.
- Focus Modules: reserved for live demos, interactive results, and dense technical workspaces. Even here, prefer one continuous workspace over several equal-weight panels.
- Images/Media: wide editorial media bands with dark framing and full-image containment. Lightbox overlays must sit above all chapter surfaces.
- Buttons: rounded, matte, quiet by default. Primary actions use green emphasis. Secondary actions stay neutral and dark.

## 5. Layout Principles
- One chapter should feel like one composed page, not a stack of unrelated cards.
- Use broad spacing and large typography before adding container chrome.
- Keep meaningful surface depth to at most two levels.
- Lead with title, summary, explanation, then interaction.
- Let images behave like media blocks embedded in the narrative flow rather than standalone decorative cards.
- Dense chapters should be organized into shelves, strips, and rows, not a grid of medium cards.

---
name: Cristian Palestrini
description: A personal portfolio staged as a small exhibition, with one painted room per project.
colors:
  plaster: "#e8e9e7"
  plaster-ink: "#1c1d1f"
  plaster-muted: "#55575c"
  plaster-line: "#cbccc9"
  charcoal-plaster: "#18191b"
  charcoal-ink: "#e6e6e3"
  charcoal-muted: "#a6a7ab"
  charcoal-line: "#34353a"
  wall-teal: "#1d4743"
  wall-teal-ink: "#e3efec"
  wall-anthracite: "#2b2d31"
  wall-anthracite-ink: "#e7e8ea"
  wall-brick: "#8a3427"
  wall-brick-ink: "#f7e6e2"
  board-felt: "#141516"
  board-felt-dark: "#0c0d0e"
  board-ink: "#e7e8ea"
  label-card: "#fbfbfa"
  label-ink: "#1d1e20"
  label-muted: "#55575c"
  frame: "#151617"
  selection-teal: "#1d4743"
  selection-teal-dark: "#8cc9bd"
typography:
  display:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  display-italic:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.75rem, 6.4vw, 5.6rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  section-head:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
rounded:
  none: "0px"
  pill: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "32px"
  container: "1240px"
  section-gap: "80px"
  room-top: "96px"
  room-bottom: "112px"
components:
  room:
    backgroundColor: "{colors.wall-teal}"
    textColor: "{colors.wall-teal-ink}"
    padding: "96px 32px 112px"
  directory-board:
    backgroundColor: "{colors.board-felt}"
    textColor: "{colors.board-ink}"
    rounded: "{rounded.none}"
    padding: "20px 28px"
  framed-work:
    backgroundColor: "{colors.label-card}"
    rounded: "{rounded.none}"
    padding: "14px"
  museum-label:
    backgroundColor: "{colors.label-card}"
    textColor: "{colors.label-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "24px"
    width: "340px"
  language-pill:
    textColor: "{colors.plaster-muted}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  language-pill-hover:
    textColor: "{colors.plaster-ink}"
---

# Design System: Cristian Palestrini

## Overview

**Creative North Star: "The Small Exhibition"**

The site is a short walk through a gallery. A plaster entrance hall carries the owner's name and a near-black directory board listing the rooms. Each project is a room painted in its own wall colour, where screenshots hang as framed works beside a museum label. The visitor leaves through a plaster exit hall that holds the about text, techniques and plain contact links.

Density is low and the pace is architectural: full-bleed coloured rooms alternate with calm plaster, and every room repeats the same anatomy (large name, room number, hung works, label). The projects are the content; plaster, frames and labels are the gallery furniture that presents them and never competes with them. One grotesk carries every voice, upright for names and italic for roles and media, the way a museum label sets a medium line.

The world explicitly rejects the developer-portfolio default of a hero plus a grid of equal project cards.

**Key Characteristics:**
- Plaster halls (light grey by day, charcoal in dark mode) bracket full-bleed project rooms.
- One wall colour per project, owned by the project data, never by the stylesheet.
- Screenshots are hung works: light mat, 6px dark frame, soft spot-lit drop shadow.
- Off-white museum labels that stay light on every wall and in both themes.
- A single family, Familjen Grotesk, in upright and italic.
- Square corners everywhere except the language pill.

## Colors

A neutral plaster gallery whose only saturated colour comes from the project walls.

### Primary
- **Duskhearth Deep Teal** (wall-teal): the first room's wall, with Mint Mist ink (wall-teal-ink). Also lends the text-selection colour on plaster (selection-teal, lifted to selection-teal-dark in dark mode).

### Secondary
- **RingLife Anthracite** (wall-anthracite): the second room's wall, with pale steel ink (wall-anthracite-ink).

### Tertiary
- **Dopolavoro Brick** (wall-brick): the third room's wall, with blush ink (wall-brick-ink).

### Neutral
- **Plaster** (plaster): page background of entrance, exit and case-study notes in light mode. Ink (plaster-ink) for text, Muted Slate (plaster-muted) for secondary text and nav, Hairline (plaster-line) for section rules and the pill outline.
- **Charcoal Plaster** (charcoal-plaster): the dark-mode hall, with charcoal-ink, charcoal-muted and charcoal-line in the same roles.
- **Directory Felt** (board-felt, deepening to board-felt-dark in dark mode): the entrance board only, a value no wall uses, with board-ink text.
- **Label Card** (label-card): mats of hung works and museum labels; label-ink and label-muted set their text. These do not change in dark mode.
- **Frame Black** (frame): the 6px frame around every hung work.

### Named Rules
**The Wall Belongs To The Project Rule.** A room's colour is set per project in the project data as a bg/ink pair and applied through `--wall` / `--wall-ink`. A new project gets a new wall pair, each ink reaching at least 4.5:1 on its wall at 80% opacity, since room numbers render at that opacity.

**The Rooms Keep Their Walls Rule.** Dark mode turns plaster into charcoal and darkens the board felt; walls, labels, mats and frames stay exactly as they are.

**The Plaster Stays Quiet Rule.** Halls carry no saturated colour. Links on plaster are underlined in the current ink, not tinted; the teal appears there only as the selection highlight.

## Typography

**Display Font:** Familjen Grotesk Variable (with Helvetica Neue, Arial, sans-serif)
**Body Font:** Familjen Grotesk Variable
**Label Font:** Familjen Grotesk Variable

**Character:** One self-hosted grotesk, set tight and heavy for names, relaxed and italic for roles and media. The pairing is upright against italic, never a second family.

### Hierarchy
- **Display** (600, clamp(2.75rem, 7vw, 6rem), 0.95, -0.04em): the owner's name and each room's project name. The home name uses clamp(2.75rem, 6.4vw, 5.6rem); the next-room link uses clamp(2.25rem, 5vw, 4.5rem).
- **Display Italic** (400 italic, same size as its display line, -0.035em, muted): the role line under the owner's name.
- **Headline** (400, clamp(1.4rem, 2.4vw, 1.9rem), 1.3, -0.015em): the about lead and contact links. The case-study summary runs larger, clamp(1.5rem, 2.8vw, 2.25rem) at 1.25.
- **Title** (600, 22px, -0.015em): label titles and board rows (board rows grow to 28px at md, -0.02em). Decision headings use clamp(1.35rem, 2.2vw, 1.75rem).
- **Body** (400, 17px, 1.6, max 62ch): about, built lists, decisions, stack.
- **Section Head** (600, 15px): the left-column heading of each exit-hall and case-study section.
- **Label** (400, 14px, 1.5): museum label body; the medium is italic, followed by the stack.

### Named Rules
**The Upright Names, Italic Roles Rule.** Names of people and projects are upright semibold; roles and the medium on a label are italic. Italic is never used for emphasis elsewhere.

**The One Family Rule.** Every voice comes from Familjen Grotesk. Hierarchy is made with size, weight, italic and tracking.

## Layout

A centred 1240px container with 20px gutters on phones and 32px from md. The entrance is a two-column grid at lg (1.05fr / 1fr): name and intro left, directory board right; it stacks below lg. Rooms run full-bleed with the container inside (96px top, 112px bottom at md). Room works align to the bottom of a grid: three phone works (210px each, the middle one dropped 56px) or a wide work plus phone, with the label pinned right. Below lg, phone works become a horizontal snap-scroll row at 64vw (max 260px) and wide works stack.

Exit hall and case-study notes use a 1fr / 2fr grid at lg: section head left, content right, sections 80px apart and divided by a 1px hairline with 40px above the content.

## Elevation & Depth

Depth is gallery lighting, not interface elevation. Halls and rooms are flat; only physical objects in the world (works, labels, the board) cast shadows, each a soft spot falling from above with a large negative spread so the shadow sits under the object.

### Shadow Vocabulary
- **Hung work** (`box-shadow: 0 2px 4px rgb(0 0 0 / 0.25), 0 30px 40px -18px rgb(0 0 0 / 0.55)`): every framed screenshot.
- **Museum label** (`box-shadow: 0 12px 20px -12px rgb(0 0 0 / 0.5)`): label cards.
- **Directory board** (`box-shadow: 0 30px 40px -24px rgb(0 0 0 / 0.55)`): the entrance board, with a 1px board-ink outline at 10%.

### Named Rules
**The Spotlight Rule.** Shadows belong to objects hung on a wall and always fall downward and soft. Text, nav, sections and links never carry shadows.

## Shapes

Walls, works, labels and the board are square-cornered (0px). The only round form is the language-switch pill (9999px) in the header. Borders are thin: the 6px work frame, 1px hairlines between sections, and 1px outlines on wall swatches and the board.

## Components

### Directory Board
Near-black felt panel listing each open room. Each row is a link: a square wall swatch (36px, 44px at md) with a 40% board-ink outline, the project name in title type, a one-line description at 80% opacity, and "Room N" right-aligned. Hover underlines the name (2px) and slides the room number 6px left over 500ms on the long-tail ease. Rows are divided by board-ink hairlines at 15%. The 404 page reuses the board as wayfinding.

### Room
A full-bleed section painted in the project's wall pair. The project name sits in display type with "Room N" at 15px and 80% opacity on the same baseline at the right. Text selection inverts to ink-on-wall.

### Framed Work
A screenshot hung as an artwork: label-card mat (14px, 10px for phones), 6px frame-black border, the hung-work shadow. With scroll-driven animation support, works settle in from 26px above with a -0.6deg tilt while their shadow tightens.

### Museum Label
Label-card panel, 24px padding, max 340px, label shadow. Order: project name (title), year (muted), italic medium followed by the stack, tagline (muted), then underlined action links with Phosphor arrow icons and a muted status line.

### Links
Underlined in the current ink (1px, offset 0.22em on plaster, 4px offset on labels, 6px on contact links); hover thickens the underline to 2px. Arrow icons nudge in their direction on hover (300ms). Header nav links are muted, unlined, and gain ink plus underline on hover.

### Navigation
A 72px header row: name left (15px semibold), section links muted at 15px right, and the language pill (13px medium, 1px hairline border, 4px 12px padding) whose border and text go to ink on hover.

### Focus
Every focusable element uses a 2px outline in currentColor, offset 4px, so focus reads on plaster, walls, labels and felt alike.

## Do's and Don'ts

### Do:
- **Do** give every new project a wall bg/ink pair in the project data and render it as a full-bleed room.
- **Do** hang screenshots as framed works (label-card mat, 6px frame, hung-work shadow), never as bare images inside a room.
- **Do** keep labels, mats and frames identical in light and dark mode; only plaster and the board change.
- **Do** set roles and media in italic and names upright, all in Familjen Grotesk.
- **Do** use Phosphor regular icons inlined as SVG, only beside links.
- **Do** keep content visible without animation; entrance and hang motion run only under `prefers-reduced-motion: no-preference`.

### Don't:
- **Don't** lay projects out as a grid of equal cards with a hero above them.
- **Don't** round the corners of walls, works, labels or the board; the language pill is the one round form.
- **Don't** add saturated colour to the plaster halls; the walls carry the colour.
- **Don't** put shadows on anything that is not an object hung in the gallery.
- **Don't** add a second typeface.

---
name: Cristian Palestrini
description: A personal portfolio staged as a projection booth running one reel per project.
colors:
  booth: "#0d0c0b"
  booth-2: "#171512"
  rule: "#2f2b26"
  tungsten: "#efe5d2"
  tungsten-dim: "#b3a78f"
  can: "#8d8f90"
  can-dark: "#4a4c4d"
  tape: "#ebe0c6"
  tape-ink: "#1d1a16"
  tape-muted: "#4b443a"
  lamp: "#e0583d"
  lamp-live: "#5cc46a"
  screen-black: "#000000"
typography:
  display:
    fontFamily: "Big Shoulders Display Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, 8.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  reel-title:
    fontFamily: "Big Shoulders Display Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 7.4vw, 5.8rem)"
    fontWeight: 800
    lineHeight: 0.86
  section-head:
    fontFamily: "Big Shoulders Display Variable, Arial Narrow, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1
  role-italic:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.4rem, 2.6vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  sheet:
    fontFamily: "Familjen Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4
  booth-data:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.04em"
    fontFeature: "tnum"
rounded:
  none: "0px"
  round: "50%"
  pill: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "32px"
  container: "1240px"
  section-gap: "80px"
  reel-top: "80px"
  reel-bottom: "112px"
  sheet-cell: "10px 14px"
components:
  rack:
    backgroundColor: "{colors.booth-2}"
    textColor: "{colors.tungsten-dim}"
    rounded: "{rounded.none}"
    padding: "28px 28px 24px"
  film-can:
    backgroundColor: "{colors.can}"
    rounded: "{rounded.round}"
  can-tape:
    backgroundColor: "{colors.tape}"
    textColor: "{colors.tape-ink}"
    rounded: "{rounded.none}"
    padding: "8px 6px 7px"
  leader-count:
    textColor: "{colors.tungsten}"
    rounded: "{rounded.round}"
    size: "64px"
  screen:
    backgroundColor: "{colors.screen-black}"
    rounded: "{rounded.none}"
    padding: "clamp(10px, 1.6vw, 18px)"
  booth-sheet:
    backgroundColor: "{colors.booth-2}"
    textColor: "{colors.tungsten}"
    typography: "{typography.sheet}"
    rounded: "{rounded.none}"
  language-pill:
    textColor: "{colors.tungsten-dim}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  language-pill-hover:
    textColor: "{colors.tungsten}"
---

# Design System: Cristian Palestrini

## Overview

**Creative North Star: "The Projection Booth"**

The site is a small projection booth running three reels. The visitor enters the dark booth, reads who the owner is, and sees the rack: a panel of film cans seen from above, each with a cream tape label naming the reel. Each project is then a reel: a leader countdown counts 3-2-1, the lamp lights the screen with the project's main shot, and the projectionist's sheet beside it lists year, status and film stock with the links. A dashed changeover line hands off to the next reel; after the last one ("End of screening") the house lights stay low for about, skills and contact links.

The booth is dark in both OS themes, on purpose: a film is watched with the lights off. The only light is tungsten cream text, the projected screens, and one status lamp on each reel: green when the product is released, red while it is not. Density is moderate and the pace is sequential, one reel after another, each repeating the same anatomy. The projects (their screenshots) are the content; cans, leader, screen frame and sheet are booth equipment that presents them.

The world replaces the earlier exhibition world entirely and rejects the developer-portfolio default of a hero plus a grid of equal project cards.

**Key Characteristics:**
- One dark booth surface (#0d0c0b) everywhere, `color-scheme: dark`, no light theme.
- Tungsten cream type; a dim tungsten for secondary text; 1px warm rules as the only dividers.
- Aluminium film cans in a rack, labelled with cream tape at a -3deg tilt.
- Each reel opens with a leader countdown and lights its screen once.
- A black screen with a soft projected-light falloff holds the main shot.
- Three families with fixed jobs: condensed display caps, a reading grotesk, a mono only for booth data.
- Square corners everywhere except round objects (cans, leader, lamp, cue) and the language pill.

## Colors

A warm near-black booth lit only by tungsten, with one status lamp: green for released, red for not yet released.

### Primary
- **Tungsten Cream** (tungsten, #efe5d2): all primary text, headings, the countdown numeral, the selection background (inverted to booth ink), and focus outlines via currentColor.

### Tertiary
- **Status Lamp** (lamp, #e0583d; lamp-live, #5cc46a): the 8px status dot (`.lamp`) on a reel's sheet, with a 3px halo. Red while the product is not released, green (`.lamp.is-live`, from the project's `live` flag) once it is out and in use. It marks release status and nothing else.

### Neutral
- **Booth Dark** (booth, #0d0c0b): page background, body, `theme-color`.
- **Booth Panel** (booth-2, #171512): the rack panel, the projectionist's sheet, the case-study changeover band.
- **Booth Rule** (rule, #2f2b26): every 1px border and section divider, the dashed changeover line, the language-pill outline.
- **Dim Tungsten** (tungsten-dim, #b3a78f): secondary text (role line, intro, sheet labels, nav, media line, rack captions) and the leader ring and crosshair.
- **Can Aluminium** (can, #8d8f90) with **Hub Steel** (can-dark, #4a4c4d): film-can discs; the groove pattern repeats #9a9c9d / #7e8081 and the rims are #a9abac and #5b5d5e insets.
- **Tape** (tape, #ebe0c6) with **Tape Ink** (tape-ink, #1d1a16) and **Tape Pencil** (tape-muted, #4b443a): the cream label across each can.
- **Screen Black** (screen-black, #000000): the masking around projected shots.

### Named Rules
**The Lights Stay Off Rule.** The site is dark in light and dark OS themes alike. There is no light palette and no `prefers-color-scheme` switch.

**The One Lamp Rule.** Saturated colour appears only as the status lamp (red or green), and the lamp only marks whether a project is released. Links, hovers and headings never take it.

**The Tungsten Link Rule.** Links are tungsten or dim tungsten and gain an underline (or switch from dim to full tungsten) on hover; they are never tinted.

## Typography

**Display Font:** Big Shoulders Display Variable (with Arial Narrow, sans-serif)
**Body Font:** Familjen Grotesk Variable (with Helvetica Neue, Arial, sans-serif)
**Booth Data Font:** IBM Plex Mono 400 (with ui-monospace, monospace)

**Character:** Condensed extra-bold caps like booth signage and can labels, a warm grotesk for reading, and a typewriter-like mono for the numbers a projectionist would log.

### Hierarchy
- **Display** (800, uppercase, clamp(3.4rem, 8.4vw, 6rem), 0.86, -0.01em): the owner's name. The 404 title uses clamp(3rem, 6.4vw, 5.25rem) at 0.88.
- **Reel Title** (800, uppercase, clamp(3rem, 7.4vw, 5.8rem), 0.86): each project name; the case-study changeover uses clamp(2.5rem, 6vw, 4.75rem) at 0.9. Tape labels set the name at clamp(0.8rem, 2.2vw, 1.45rem), 0.95.
- **Section Head** (800, uppercase, 28px, 1): left-column heads after the screening and in the case study notes.
- **Role Italic** (400 italic, clamp(1.4rem, 2.6vw, 2rem), -0.02em, dim): the role under the name; the media line beside a reel title is 18px italic dim.
- **Headline** (400, clamp(1.4rem, 2.4vw, 1.9rem), 1.3, -0.015em): the about lead and contact links. The case summary runs clamp(1.5rem, 2.8vw, 2.25rem) at 1.25, max 38ch.
- **Title** (600, clamp(1.35rem, 2.2vw, 1.75rem), -0.02em): decision headings in the case study.
- **Body** (400, 17px, 1.6, max 62ch): about, built list, decisions (dim), stack, skills.
- **Sheet** (400, 14px, 1.4): the projectionist's sheet rows; sheet links 15px; rack captions 13px.
- **Booth Data** (`.booth-data`: Plex Mono 400, 12px, uppercase, 0.04em, tabular): the rack header and count, reel numbers and year on tapes (9-10px), the year cell (13px), the still caption, the changeover line.

### Named Rules
**The Three Jobs Rule.** Big Shoulders sets names and section heads, always uppercase and 800. Familjen sets everything read. Plex Mono appears only through `.booth-data`, for numbers and booth logging.

**The Italic Is A Role Rule.** Italic marks roles and media lines only, never emphasis.

## Layout

A centred 1240px container with 20px gutters on phones and 32px from md. The entrance is a two-column grid at lg (1fr / 1.05fr, gap 56px): name, role, intro and hint left, rack right; it stacks below lg, where the rack bleeds to the screen edges below sm. The rack is a three-column grid of cans (gap 14px, 20px at md).

Each reel is a full-width section with a top rule, 64px top / 96px bottom on phones and 80px / 112px from md. Anatomy: leader countdown (64px), then title and media line on one baseline, then the projection wall: the main screen and, when the project has one, a portrait still framed as a second screen beside it. From md up the two sit in one row at the same height (each takes flex-grow equal to its image's aspect ratio, gap 28px; the still fills the row height with object-fit cover, top-anchored); on phones they stack and the still is 58% wide, max 300px. Below the wall, 32px down, the projectionist's sheet runs full width: a two-column table on phones, one row of four columns from md (year 6rem, status, film stock, links). Every screenshot is a link: a click opens the zoom dialog, one native `<dialog>` in Base.astro, opaque booth black, the image up to 1600px wide (a 2400px wide or 1200px phone WebP made with getImage) with its alt text as a dim caption, closed by Esc, a square 44px X top right, or a click outside the image; focus returns to the link. Links share a carousel group per project (`data-zoom-group`, the slug): the dialog steps through every screenshot of that project with square 44px arrows (mid-height at the sides, at the bottom on phones), the left and right keys, or a horizontal swipe, and shows a Plex Mono `n / total` above the caption. On the home page a reel's other screenshots are hidden zoom-only links, so the carousel reaches them too. Without JS the link opens the large image. The changeover row closes the reel 64px below.

After the screening and in the case-study notes, sections use a 1fr / 2fr grid at lg (gap 64px): section head left, content right, 80px apart, each divided by a 1px rule with 40px above the content.

## Elevation & Depth

Depth comes from light, not interface elevation. The booth surface and panels are flat; physical objects cast short dark shadows, and the screen is the only thing that emits light, as a faint cream glow spilling downward.

### Shadow Vocabulary
- **Film can** (`box-shadow: inset 0 0 0 6px #a9abac, inset 0 0 0 8px #5b5d5e, 0 18px 26px -14px rgb(0 0 0 / 0.8)`): rims plus a drop shadow; a radial sheen at 30% 25% (white 28%) sits on top.
- **Tape label** (`box-shadow: 0 2px 3px rgb(0 0 0 / 0.35)`): the tape on each can.
- **Screen** (`box-shadow: 0 0 0 1px #000, 0 40px 80px -40px rgb(239 229 210 / 0.16)`): projected-light spill; an inner radial vignette (transparent 55% to black 42%) darkens toward the masking.
- **Lamp halo** (`box-shadow: 0 0 0 3px rgb(224 88 61 / 0.18)`, green `rgb(92 196 106 / 0.2)`): the status dot.

### Named Rules
**The Only The Screen Glows Rule.** Light-coloured shadow belongs to the screen alone. Text, nav, sheet and sections carry no shadow.

## Shapes

Panels, the sheet, screens, tapes and stills are square (0px). Round forms are reserved for round objects: film cans, the leader ring with its crosshair and sweep, the lamp dot and the changeover cue mark (50%), plus the header language pill (9999px). Borders are 1px rules; the leader ring is 2px dim tungsten; the changeover line is 1px dashed.

## Components

### Rack
The entrance panel, a `<nav>` on booth-2 with rule borders. Header row in booth data: "Booth · now showing" left, reel count right. Three film cans seen from above, each a link to its reel. On hover or focus the can rotates -8deg and lifts 4px over 500ms (cubic-bezier(0.16, 1, 0.3, 1)) and its caption brightens. Captions (13px dim) show from sm; on phones only the tape is visible and the name stays in an sr-only span. The 404 page reuses the rack as wayfinding.

### Film Can and Tape
Aluminium disc with concentric grooves, hub ring and rims. The tape spans 84% of the disc at -3deg: the project name in display caps (first word for names over 12 characters) above "Reel N · year" in 9-10px booth data, tape-muted.

### Leader Countdown
A 64px circle with a 2px dim ring, a 1px crosshair at 50% opacity, a conic sweep in tungsten at 22%, and the numeral in 34px display caps. Decorative (`aria-hidden`); the reel number is read from an sr-only prefix in the title.

### Screen
Black masking with clamp(10px, 1.6vw, 18px) padding around the shot, the screen glow and inner vignette. A changeover cue (14px white radial dot) sits top right at opacity 0.

### Projectionist's Sheet
A booth-2 box with rule borders: a definition list (7.5rem label column) for year (booth data 13px), status (with the lamp dot) and film stock (up to 8 stack items), then links separated by rules, each with a Phosphor arrow right-aligned. The read-project arrow nudges 4px right on hover over 300ms.

### Changeover
A booth-data row: "Reel change" (or "End of screening"), a 1px dashed rule, and a link to the next reel with "→". On case studies it becomes a full-width booth-2 band with the next project name in reel-title caps (2px underline offset 8px on hover, arrow sliding 8px over 500ms).

### Navigation
A 72px header row: name (15px semibold) left; reels, about and contact links in dim 15px that turn tungsten and underline on hover (reels and about hide below sm); then the language pill (13px medium, 1px rule border, 4px 12px) whose border and text turn tungsten on hover. A skip link appears on focus as a tungsten box with booth text. Footer: rule above, dim 14px copyright and a GitHub source link.

### Links and Icons
Body links use the default underline (1px, offset 0.22em); contact links are 6px offset and thicken to 2px on hover, with a leading icon and, on external links only (not the email), a trailing up-right arrow that nudges up and right over 300ms. Icons are Phosphor regular, inlined SVG, `aria-hidden`, and appear only beside links.

### Focus
Every focusable element uses a 2px outline in currentColor, offset 4px.

### Motion: The Screening
The one authored moment, run by an inline script in Base.astro. With JS, IntersectionObserver and `prefers-reduced-motion: no-preference`, reels whose screen is not at least half in view at load start dark (`is-dark`: the shot is hidden, opacity 0, so the screen is plain black) with the leader at 3. When half of a reel's screen is in view (IntersectionObserver on `.screen`, threshold 0.5), the leader counts 3-2-1 at 700ms per step with the sweep turning, then the reel becomes `is-lit`: the shot fades up over 0.9s from brightness 0.5 and 3px blur, sharpening over 1.4s (cubic-bezier(0.16, 1, 0.3, 1)) and the cue flashes once (3.6s, after 2.2s). Each reel plays once. Reels whose screen is already half in view at load are lit at once (the case study). Without JS or with reduced motion every screen is lit and the leader reads 1. Smooth scrolling also applies only without reduced motion.

## Do's and Don'ts

### Do:
- **Do** present every new project as a reel: leader, display-caps title with italic media line, screen, projectionist's sheet, changeover.
- **Do** give every new project a can in the rack with a tape label, and keep the rack the entrance's wayfinding.
- **Do** keep the whole site on booth dark in both OS themes, with tungsten type and rule dividers.
- **Do** use the lamp only for a project's release status on the sheet: green released, red not yet.
- **Do** set names and section heads in Big Shoulders 800 caps, reading text in Familjen, and numbers in `.booth-data` Plex Mono only.
- **Do** keep every screen fully visible without JS and under reduced motion; the countdown and light-up are an enhancement that runs once.
- **Do** use Phosphor regular icons inlined as SVG, only beside links.

### Don't:
- **Don't** lay projects out as a grid of equal cards under a hero.
- **Don't** add a light theme or brighten the booth surface.
- **Don't** use the lamp red or green, or any other saturated colour, for links, hovers or decoration.
- **Don't** put Plex Mono on running text or Big Shoulders on body copy.
- **Don't** round panels, screens, sheets or tapes; round shapes belong to round objects and the language pill.
- **Don't** give text or panels a glow; only the screen spills light.
- **Don't** replay the countdown or hide content behind it.

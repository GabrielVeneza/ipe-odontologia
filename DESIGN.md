---
name: Ipê Odontologia
description: A family dental clinic in Méier, drawn as the family's dental health booklet (caderneta).
colors:
  capa: "#1f5fa8"
  capa-escura: "#174a85"
  capa-funda: "#12386a"
  papel: "#f4f7f2"
  papel-2: "#e9f0ea"
  branco: "#ffffff"
  tinta: "#14233d"
  tinta-2: "#3d4c66"
  caneta: "#1b3f8f"
  ipe: "#f2c230"
  ipe-claro: "#ffd34d"
  ipe-core: "#b87a14"
  verde: "#2f8a5b"
  verde-escuro: "#1f6b44"
  rosa: "#e06a8f"
  rosa-tinta: "#a83660"
  rosa-papel: "#fbe9ef"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, sans-serif"
    fontSize: "clamp(3.4rem, 7.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque Variable, Bricolage Grotesque, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  label:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.06em"
  handwriting:
    fontFamily: "Kalam, cursive"
    fontSize: "1.15em"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  foto: "4px"
  moldura: "6px"
  opcao: "8px"
  vaga: "10px"
  pilula: "999px"
spacing:
  row: "2.25rem"
  row-mobile: "2rem"
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  pagina: "6.75rem"
components:
  button-whatsapp:
    backgroundColor: "{colors.ipe}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pilula}"
    padding: "0.9rem 1.6rem 0.9rem 1.3rem"
    height: "3.5rem"
  button-whatsapp-hover:
    backgroundColor: "{colors.ipe-claro}"
    textColor: "{colors.tinta}"
  button-whatsapp-compact:
    backgroundColor: "{colors.ipe}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pilula}"
    padding: "0.5rem 1rem"
  option-card:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.opcao}"
    padding: "0.7rem 0.85rem"
  option-card-selected:
    backgroundColor: "#eaf1fb"
    textColor: "{colors.tinta}"
    rounded: "{rounded.opcao}"
  link-confirm:
    textColor: "{colors.verde-escuro}"
    height: "2.75rem"
  nav-bar:
    backgroundColor: "{colors.capa-funda}"
    textColor: "{colors.branco}"
    padding: "0.7rem clamp(1.25rem, 4vw, 4rem)"
  plan-cell:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    padding: "1rem 1.25rem"
    height: "6.75rem"
---

# Design System: Ipê Odontologia

## Overview

**Creative North Star: "The Family Caderneta"**

The site is the family's dental health booklet, the kind of caderneta de saúde a Brazilian parent already keeps in a drawer. A saturated blue cover owns whole regions of the page; inside, pale green-grey paper carries printed field labels, hairline ruled rows, values entered by hand in ballpoint blue, and round rubber stamps pressed at an angle. Every section is a booklet page the visitor already knows how to read: an identification page, a treatment record table, a growth curve, a staff page with signatures, a stamped table of accepted plans.

Density is calm and form-like. Content sits in rigid row bands that draw their own rules rather than floating in cards. Absence is drawn as deliberately as presence: an empty slot is a dashed box or a blank underline waiting to be filled, and filling it (choosing a time of day) writes the entry by hand and stamps it. Depth is flat paper; the only lift in the system belongs to the WhatsApp action.

The world rejects the category default of a stock smiling photo beside a tagline over a row of service cards. Notebook ruling appears only where handwriting sits on it, never as wallpaper under content.

**Key Characteristics:**
- Blue cover regions (top bar, opening cover, plans page, back cover) alternating with pale paper pages.
- Printed labels in uppercase tracked sans; entered values in Kalam handwriting in ballpoint blue.
- SVG rubber stamps: double ring, curved uppercase text, rotated, multiplied onto the paper.
- Hairline ruled rows and 2px page-head rules instead of cards and shadows.
- Empty slots drawn as dashed boxes or blank underlines.
- Ipê yellow reserved for the booking action and the clinic's flower mark.

## Colors

A booklet palette: one saturated cover blue in three depths, near-white green-grey paper, navy ink, and three small stamp/ink accents (ipê yellow, record green, children's pink).

### Primary
- **Caderneta Cover Blue** (capa): the cover itself. Fills the opening cover panel and the back cover, colours the identification heading, the dentist specialty line, the FAQ plus icon, the map-list icons and the stamp default tone. Never used as a small chip; it owns regions.
- **Cover Blue, Inner Page** (capa-escura): background of the plans page, a darker cover spread inside the booklet.
- **Cover Blue, Spine** (capa-funda): the sticky top bar and the footer strip, the booklet's spine at both ends.

### Secondary
- **Ipê Yellow** (ipe): the booking action (both WhatsApp pills), the flower mark's petals, text selection, the nav hover underline, the FAQ hover underline, and the "ask on WhatsApp" link on the blue plans page.
- **Ipê Yellow, Lit** (ipe-claro): hover state of the yellow pills only.
- **Ipê Core** (ipe-core): the flower's centre and stamen dots inside the mark.

### Tertiary
- **Record Green** (verde): stamp ink for "aceito / avaliação" stamps; green means accepted.
- **Record Green, Deep** (verde-escuro): the "send this preference" text link in the filled slot (text-safe green on paper).
- **Children's Ink** (rosa-tinta): the children's page: heading, page-head rule, growth curve line, milestone dots and rules, age axis, the handwritten note, and the preference stamp.
- **Children's Paper** (rosa-papel): background of the children's page and the halo around curve points.
- **Focus Pink** (rosa): keyboard focus outlines and the text caret only.

### Neutral
- **Booklet Paper** (papel): default page background and the plan cells on the blue plans page.
- **Booklet Paper, Shade** (papel-2): map frame fill and scrollbar track.
- **White** (branco): type on blue regions, radio option fill.
- **Navy Ink** (tinta): body text, the 2px page-head rule, the map frame border; at alpha it draws every hairline (0.22 for rows, 0.28 for identification fields, 0.35 for signature and slot lines).
- **Faded Ink** (tinta-2): field labels, secondary copy, table notes, CRO lines.
- **Ballpoint Blue** (caneta): handwritten entries in filled fields.

### Named Rules
**The Cover Owns Regions Rule.** Cover blue appears as whole bands (top bar, cover, plans page, back cover), not as buttons, badges or tinted cards.

**The Ipê Is The Action Rule.** Yellow belongs to booking and to the clinic mark. If a yellow element is not the flower and does not lead to WhatsApp, it is a hover or selection trace, nothing more.

**The Pink Ring Rule.** Bright pink (rosa) marks keyboard focus and the caret only; the children's page speaks in the deeper rosa-tinta.

## Typography

**Display Font:** Bricolage Grotesque Variable (with sans-serif)
**Body Font:** Atkinson Hyperlegible Next Variable (with system-ui, sans-serif)
**Handwriting Font:** Kalam (with cursive)

**Character:** A heavy, slightly quirky grotesque plays the booklet's printed headings; a hyperlegible sans carries everything a patient must read (chosen for older readers); Kalam is the ballpoint pen that fills the fields. Numerals are tabular across the page.

### Hierarchy
- **Display** (800, clamp(3.4rem, 7.4vw, 6rem), 0.92, -0.035em): the clinic name on the cover only, broken over two lines.
- **Headline** (800, clamp(2rem, 4.2vw, 3.4rem), 1, -0.03em, balanced wrap): each booklet page title, left half of the page head. The back-cover call uses the same voice larger (clamp(2.4rem, 5.5vw, 4.4rem), 0.98).
- **Title** (700, 1.15–1.4rem, -0.01em): row names in tables, dentist names, plan names, FAQ questions (clamp(1.2rem, 2vw, 1.5rem)), the slot legend.
- **Body** (400, 1.0625rem, 1.55): running copy; page-head intros at 1.1rem capped at 44ch, FAQ answers at 1.08rem capped at 68ch, table notes at 52ch.
- **Label** (700, 0.8–0.9rem, 0.06–0.08em, uppercase): printed field labels (Endereço, Horário), table column heads, the cover series line, the identification heading in cover blue.
- **Handwriting** (Kalam 400, 1.15em of context, 1.3, ballpoint blue): entered values in fields and table cells, the slot entry (1.4rem), dentist signatures (1.3rem, rotated -3deg), hours, the children's note (clamp(1.4rem, 2.4vw, 1.9rem) in children's ink).

### Named Rules
**The Filled Field Rule.** Kalam writes only values entered into the booklet: field contents, who/how-long cells, signatures, the chosen preference, the note to children. Labels, headings and actions are never handwritten.

**The Printed Label Rule.** Uppercase tracked labels name a field, a column or a form. They sit beside or above the value they label, never above a headline as decoration.

## Layout

A full-bleed single column of booklet pages, each padded by the side gutter (clamp(1.25rem, 4vw, 4rem)) and three row units top and bottom (row = 2.25rem, 2rem under 560px). The opening is a two-panel spread: cover blue at 45fr, the open identification page at 55fr, filling the viewport below the 3.6rem top bar. Every inner page opens with a page head: headline left, intro right (justified to the end), closed by a 2px rule in the page's ink.

Content inside pages is a rigid row-band grid: the treatment table (1.1 / 1.1 / 0.8 / 2.2fr), identification fields (7.5rem label column), team in two ruled columns with a vertical hairline between, plans as a three-column ruled cell grid, FAQ as ruled disclosures (max 62rem), map and info list at 1.4 / 1fr. Form content caps at 36rem.

Breakpoints at 1100px (nav tightens, milestones to 3 columns), 900px (nav hides leaving the yellow Agendar pill, spread stacks cover first, page head and team collapse to one column, table rows recompose as name + time then full-width cells, plans to 2 columns) and 560px (row unit shrinks, main action stretches full width, field labels stack over values, options stack, plans to 1 column).

### Named Rules
**The Row Band Rule.** Forms, tables and lists draw their own hairline rules (navy ink at 0.22 alpha, 1px). Group content with rules, not with boxes.

**The Ruling Under Handwriting Rule.** Notebook ruling (a repeating line every row unit) appears only beneath handwriting that sits on it, as in the children's note. Never as a background texture under printed content.

## Elevation & Depth

The booklet is flat paper. Depth comes from region colour (blue cover against pale paper), from rules of different weights, and from stamps multiplied into the paper (mix-blend-mode multiply, 0.88–0.9 opacity). Exactly one element casts a shadow: the main WhatsApp button, which lifts 2px on hover.

### Shadow Vocabulary
- **Action lift** (`box-shadow: 0 6px 18px -6px rgb(6 20 48 / 0.55)`; hover `0 10px 24px -8px rgb(6 20 48 / 0.6)`): the large WhatsApp pill only.
- **Selected ring** (`box-shadow: inset 0 0 0 1px` cover blue): doubles the border of a chosen option; a stroke, not elevation.
- **Paper halo** (`box-shadow: 0 0 0 4px` children's paper): separates curve points from the curve line.

### Named Rules
**The One Lift Rule.** Only the booking action floats. Everything else is ink on paper.

## Shapes

Mostly square paper with small, purposeful corners: 4px on the 3x4 photo slot and focus outlines, 6px on the map frame, 8px on option cards, 10px on the preference slot, full pills on the booking buttons, full circles on stamps and numbered curve points. Rubber stamps are double rings (3px outer, 1.5px inner) rotated between -14deg and 13deg, never level.

### Named Rules
**The Dashed Absence Rule.** An empty slot is a 2px dashed box (cover blue at 0.45 on paper, white at 0.55 on blue): the unfilled preference, the missing 3x4 photo, the "your plan is not listed" cell. Blanks are designed, not hidden.

## Components

### Buttons
Round, warm and unmistakable: the only yellow, the only shadow.
- **Shape:** full pill (999px).
- **Primary (Agendar pelo WhatsApp):** ipê yellow, navy ink text, 700 at 1.12rem, WhatsApp glyph drawn as inline SVG, min height 3.5rem, action lift shadow. Stretches full width under 560px. The label changes to the chosen period once the slot is filled.
- **Hover / Active:** lit yellow, translateY(-2px), deeper shadow over 0.25s on the shared ease (cubic-bezier(0.16, 1, 0.3, 1)); active returns to rest.
- **Compact (top bar Agendar):** same yellow pill, 0.5rem 1rem, no shadow.
- **Confirm link (send this preference):** deep record green, 700, 2px underline turning yellow on hover, min height 2.75rem, fades in after the stamp lands.

### Option Cards (Próximo retorno)
- **Style:** white fill, 1.5px navy hairline at 0.25, 8px corners, label in 700 over a faded-ink detail line; the native radio is visually hidden.
- **State:** hover turns the border cover blue; checked adds a pale blue fill (#eaf1fb) and an inset ring; keyboard focus draws the pink outline around the whole card.

### Navigation
Sticky spine-blue bar: flower mark plus wordmark in display 700, six section links in white at 0.86, a 2px ipê-yellow underline on hover, and the compact yellow pill at the end. Under 900px the links hide and the pill alone remains.

### Rubber Stamp (signature)
SVG double ring with an uppercase arc on top, the clinic name in small caps on the bottom arc, and a bold display word in the middle (shrinks for words longer than 7 characters). Tones: blue (default), green (accepted, first visit), pink (preference). Placed rotated and overlapping its field edge. When pressed live, it lands with a scale-from-1.6 blur-in "thud" (0.45s, 0.55s delay) after the handwriting reveals left to right (clip-path, 0.9s).

### Ruled Field
A label column (7.5rem, uppercase label in faded ink) and a handwritten value baseline-aligned on a navy hairline, row height 1.5 row units. Under 560px the label stacks above the value.

### Plan Cell
Paper cell inside the blue plans page, ruled on right and bottom, plan name in title type with a green "ACEITO" stamp at its right. The grid ends with a dashed empty cell that links to WhatsApp in yellow.

### Disclosure (Dúvidas)
Ruled rows; question in title type with a cover-blue plus that rotates 45deg when open (0.3s ease); hover underlines the question 3px in ipê yellow. The first item opens by default.

## Do's and Don'ts

### Do:
- **Do** give cover blue whole regions and put content pages on booklet paper (#f4f7f2).
- **Do** separate rows with 1px navy hairlines at 0.22 alpha and close each page head with a 2px rule in the page's ink.
- **Do** write entered values in Kalam ballpoint blue and keep labels in uppercase tracked Atkinson 700.
- **Do** mark acceptance and confirmation with a rotated green SVG stamp multiplied onto the paper.
- **Do** draw empty slots as 2px dashed boxes or blank underlines, at the same care as filled ones.
- **Do** keep pages on the row unit (2.25rem): page padding is three rows, field rows are one and a half.
- **Do** honour reduced motion: the handwriting reveal, stamp thud and lift collapse to instant.

### Don't:
- **Don't** lay notebook ruling under printed content; ruling belongs only under handwriting.
- **Don't** wrap content in shadowed cards; the WhatsApp pill is the only element with a shadow.
- **Don't** use ipê yellow for anything other than booking, the flower mark, selection and hover traces.
- **Don't** use bright pink outside focus outlines and the caret.
- **Don't** handwrite headings, labels or buttons.
- **Don't** place an uppercase label above a headline as an eyebrow; labels name fields and columns.
- **Don't** set stamps level or draw them as raster images; they are rotated SVG rings in currentColor.

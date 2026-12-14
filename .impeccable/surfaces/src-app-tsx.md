---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["index.html"]
---

# Surface: home landing page (index.html → src/App.tsx)

Mode: Persuade. Audience: families in Méier who need a dentist; most arrive on a phone. Action: book on WhatsApp (pre-filled message). Proof: named dentists with CRO numbers, plans, hours and address. Testimonials, ratings and patient counts are never invented. Build path: code-led (no image generation available).

## Direction contract

THESIS: The site is the family's dental health booklet (caderneta). Each section is a booklet page the patient already knows how to read: identification, team, plans as a stamped table, guidance as FAQ. It refuses the category default of a stock smiling photo on the right, a tagline on the left and a row of service cards.

OWN-WORLD: A cover in saturated caderneta blue (#1f5fa8) that owns whole regions. Inner pages on pale ruled green-grey paper (#f4f7f2) with hairline ruled rows. A pink (#e06a8f) child band, record-table green (#2f8a5b) for "aceito/ok" stamps, and navy ink (#14233d). Rubber-stamp marks: a rotated ring with uppercase text, drawn as SVG. Ballpoint handwritten entries sit in the filled fields. Empty slots are designed too, as dashed boxes waiting to be filled. Rigid row bands: forms, tables and lists draw their own hairline rules (the booklet's ruled table). Notebook ruling appears only where handwriting sits on it (the children's note), never as wallpaper under content (approved by the user on 2026-12-13 after the finish review).

STORY: The visitor sees right away that this is a family clinic in Méier, finds their plan, sees the dentists by name and CRO number, reads the answers about pain, children and price, and taps "Agendar pelo WhatsApp".

FIRST VIEWPORT: Desktop: the left ~45% is the blue booklet cover with the clinic name in large display type, "Caderneta de saúde bucal da família", an ipê-flower mark and the primary action. The right ~55% is the open identification page: ruled fields filled in by hand (Endereço, Horário, Convênios, Telefone), a "PRIMEIRA CONSULTA · AVALIAÇÃO" stamp, and an empty "Próximo retorno: __/__" slot that the WhatsApp button fills. Mobile: the cover first with the action visible, then the identification page.

FORM: Caderneta de saúde da criança, item 3 on my ordered list (assigned). seed:ac3a0bbef99cfa48. Raises: absence drawn as deliberately as presence (from seven-segment); a rigid row-band grid (from jacquard).

Signature interaction: the "próximo retorno" slot. When the visitor picks a time of day (manhã/tarde/sábado), the slot fills in by hand with a stamp thud, and the WhatsApp message carries that choice.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

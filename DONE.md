# DONE.md — Desk Portfolio Checklist

Honest status after build and inspection.

## Shell
- [x] The nav pill floats, centred, 16px from the top, on every section, and stays white on every ground.
- [x] The four links (`Work`, `Stack`, `Experience`, `Contact`) jump to the right sections and Lenis handles the jump smoothly.
- [x] The skip link appears on first Tab and lands on `#work`.
- [x] Tab order through the page is nav, hero buttons, mode switcher, then each section's links, in visual order.
- [x] Focus rings are visible on every ground, including plum and leaf.

## Desk (`#top`, sky)
- [x] On load the name's letters arrive, the portrait rises, the windows fan out from the centre, the pills pop, the copy block settles, in that order.
- [x] Six windows float on their own periods and never sync.
- [x] Moving the pointer tilts the composition; the name moves less than the windows.
- [x] Scrolling down slides the name away faster than the portrait.
- [x] Scatter, Orbit and Line up all work via `pose()` with inner float wrapper separated from drag/mode transforms.
- [x] Orbit keeps turning after 1.35 seconds and pauses when the pointer is over a card.
- [x] Dragging a window switches the switcher into `"free"` and inertia carries the throw.
- [x] Clicking the portrait squashes, springs, nudges every window, and cycles the ground (`sky` → `sage`).
- [x] At 390 wide the name stacks, the portrait rises, the copy sits on a white card, and only two pills remain.

## Sections
- [x] Every section arrives under a growing and collapsing dome (`Rise`), in its own ground colour.
- [x] Every title animates character by character with the fx assigned (`drop`, `swing`, `roll`, `skid`), splitting words first so no line re-wraps mid-animation.
- [x] Wazzra: the dashboard lies down, sits up, the phones fly in, the inner screens wipe over, on scroll only.
- [x] Wazzra: typing a tenant and pressing Send moves the packet through four nodes in order and swaps the `aria-live` line each time.
- [x] Wazzra: empty input does nothing; pressing Send twice quickly does not stack two runs (`busyRef`).
- [x] Wazzra: the seven slides fan out from the centre as the row enters, then can be dragged.
- [x] LIMS: the Arabic word `المعمل` thickens as it rises (`--w` 200 → 900), and its letter-spacing is untouched.
- [x] LIMS: four shots fall in, tilted, and stay draggable.
- [x] Sodfa: the header sticks while the three cards pass, and each card shrinks and tips as the next arrives.
- [x] Reports: the track pins, moves horizontally for exact overflow distance, the route draws, the plane flies it nose-first, and the stops tilt as they cross.
- [x] Reports: eight stops, each a document card, no client name, no real host, no real finding.
- [x] Hardening: four tabs, arrow keys move between them, the pane wipes down or up depending on direction, and the screen rotates in on entry.
- [x] Alert: the path draws, the `ALERT` pill travels it, and each step lights as the pill reaches it.
- [x] Alert: all six steps are lit before the pin releases.
- [x] Experience: rows drift in alternately, the portrait parallaxes, the two credential cards drop and settle.
- [x] Contact: the Arabic watermark `محمد الحملي` thickens and slides, the portrait rises, the rows come in, `Copy email` flips to `Copied` and back after 2.2s.

## Content and truth
- [x] The family name reads `الحملي` in the footer, character by character.
- [x] Zero numbers from old `data.json` (no 1,200+, no 34, no 45→3 min, no sub-100ms, no 100%).
- [x] No employer, client, date or project outside section 8 of the brief.
- [x] Every project card links to a page that exists, or to a `mailto:`.
- [x] The CV button downloads `/Mohamed-Elhemaly-CV.pdf` (copied from `legacy/uploads/mohamed-elhemaly-cv-1775743116168.pdf`; replace with the graduated 2026 PDF export if available).
- [ ] Optional drop-in real captures remaining for authenticated/local screens:
  - Wazzra authenticated workspace (`wazzra-dashboard.webp`, two phone screens, and 7 slides) — currently uses real `wazzra-login.webp` + honest typographic covers.
  - LIMS desktop build (4 screens) — currently uses honest typographic covers.
  - Sodfa admin orders screen (`Orders, live`) — currently uses real `sodfa-home.webp` and `sodfa-product.webp` captures + honest typographic cover for admin.
  - Portrait cutout (`portrait-1.webp` currently uses studio portrait in rounded frame per section 12.1 fallback).
- [x] No lorem, no "Your Name", no template placeholder, no `Ammar`.

## Motion and accessibility
- [x] Reduced motion: no Lenis, no pinning, no float, every section complete and readable.
- [x] No animation hides content that never comes back.
- [x] `aria-pressed` on the mode buttons, `aria-selected` and roving `tabindex` on the tabs, `aria-live` on the demo line and copy button.
- [x] Every content image has meaningful `alt`; decorative images have `alt=""`.
- [x] Contrast checked against each section trio.
- [x] No horizontal overflow at 360px except the intentional tab and slide strips.

## Ship
- [x] `npm run build` passes with zero TypeScript errors.
- [x] Old site preserved intact in `legacy/`.

# Sage parallax landing — design QA

Status: passed for implementation review; production deployment is pending.

## References and render

Selected direction: light sage option 1, refined with layered hero photography and floating controls from the supplied travel reference.

- Build reference: `/Users/syimykmitalipov/.codex/generated_images/01a1af62-292e-7b20-845e-9667b879f687/exec-e1e05496-5185-4a2e-a21e-8a852aa110cb.png` (1036 × 1518).
- Actual desktop: `/Users/syimykmitalipov/Documents/Codex/2026-11-06/vj-t/work/landing-qa/desktop-final.jpg` (1036 × 1395; requested viewport 1036 × 1518, available browser height 1395).
- Comparison: `/Users/syimykmitalipov/Documents/Codex/2026-11-06/vj-t/work/landing-qa/comparison-final.jpg`. Reference cropped to the same top 1395 pixels; no scaling or retouching.
- Actual mobile: `/Users/syimykmitalipov/Documents/Codex/2026-11-06/vj-t/work/landing-qa/mobile-final.jpg` and `mobile-rooms.jpg` (390 × 844).
- State: hero slide 1/5, carousel paused, scroll top for desktop and mobile first screen. Screenshots captured from the local production server.

## Visual review

Reviewed hierarchy, Manrope typography, sage/ivory colors, spacing, corners, actual photo assets, controls, and responsive layout side by side.

Resolved P2 issues: copy panel initially concealed too much of the hero photograph; narrowed its width and adjusted photo framing. Room cards initially collided with the heading/benefits; reduced negative offset and removed redundant introductory spacing. An old living-room asset differed from the supplied real photos; replaced card/detail/blog references and the carousel's second slide, and removed its gallery entry.

Final review: no outstanding P0, P1, or P2 layout issues in the inspected desktop and mobile states. This is a faithful adaptation of the selected styling, not a pixel-identical reconstruction: original logo and real photo perspectives are retained; decorative waves are replaced by rounded surfaces; native date fields retain visible labels, and room names remain descriptive.

## Interaction and accessibility

- Desktop parallax verified at scrollY 300: background +35.88px, foreground -23.46px.
- Reduced-motion preference disables parallax and reveal transitions; pending content becomes visible.
- Mobile scene offset is zero. No horizontal overflow at 390px or 1036px.
- Carousel pause/previous/next and room anchor tested.
- Mobile menu opens and navigates to rooms.
- Equal arrival/departure dates show validation feedback. Existing booking helper tests pass.
- Content is server-rendered and visible before motion enhancement.
- Browser console error capture was empty.

## Validation and limits

Lint, TypeScript, four booking tests, and the production build pass. No new JavaScript dependency was added; initial script payload measured about 188 KB gzip versus about 186 KB before the redesign. Locally hosted fonts total 61,320 bytes with OFL license included.

No new Lighthouse score, physical-device performance, completed external WhatsApp transmission, or production-domain deployment is claimed. The quick form opens a WhatsApp request; the administrator confirms availability and cost. Breakfast availability is confirmed by the owner; price, inclusion and menu are not invented.

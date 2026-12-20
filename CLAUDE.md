# FlyHigh Freight homepage replica

Practice project: replicate the homepage of https://flyhigh-freight-redo.vercel.app as closely as possible. umang is learning by building this.

## How we work
- ONE step per prompt. Explain the plan in a few lines, build only what the prompt asks, then stop.
- Copy the reference as-is: same layout, spacing, type and colours. No redesign, no extra features.
- Homepage only. Links to other pages can point to "#".
- 3D scenes: the reference has ~9 small WebGL isometric scenes. Do NOT build them unless a prompt asks. Use a placeholder panel instead: a rounded rectangle in #E4F2FB with a faint 1px #D8E0EA border and a small mono label like "3D: port scene", at the same size and position.
- All page text is in content.md. Use it word for word.
- Client logos / photos: use simple placeholders (initials in a circle, grey boxes). Don't hotlink assets from the reference site.

## Stack
Next.js 16 (App Router) in THIS folder, TypeScript, Tailwind CSS, no src/ dir. next/font for fonts. Keep components small: components/sections/<Section>.tsx, components/ui/ for shared bits (Button, Eyebrow, Container).

## Design tokens (measured from the reference)
- Page background: #F3F6F9. Cards: #FFFFFF with 1px border #D8E0EA, radius ~12px.
- Text: ink #0C1B2E (headings, body); muted #47566E (paragraphs).
- Primary blue: #00629C (primary buttons, eyebrow labels, links). Dark navy #0F2742 (dark sections, footer). Light blue tint #E4F2FB (illustration backgrounds). Accent gold #BF9F62 (used sparingly, e.g. logo).
- Fonts: Archivo (headings, weight 700, tight letter spacing about -0.02em), IBM Plex Sans (body 16px / 1.6, buttons 15px weight 500), IBM Plex Mono (eyebrow labels: 12px, weight 500, uppercase, letter spacing ~0.12em, colour #00629C).
- Sizes: h1 68px / 1.08, h2 48px / 1.08, h3 24px / 1.08.
- Buttons: radius 10px, height ~44px. Primary: bg #00629C, white text. Secondary: white bg, #0F2742 text, 1px border.
- Content width: about 1160px max, 20-24px side padding.

## Homepage sections (top to bottom)
1. Header: logo left (placeholder "FlyHigh" wordmark), links Services, Industries, Where we ship, About, Contact; "Get a quote" primary button right. Sticky, white-ish.
2. Hero: eyebrow, big h1 over ~6 short lines on the left, intro paragraph, buttons "Get a quote" + "See the services"; 3D port scene on the right (placeholder); a row of 4 stats below.
3. Services: 6 white cards in a 3x2 grid, each with a flat illustration in a light-blue box (simple SVG: plane, ship, document + barrier, shelves, briefcase + passport, truck), mono number, h3, text, "Read more" link.
4. Door to door: heading + intro, a wide 3D road scene (placeholder), then 5 step columns each with a top rule, mono "STEP n", title, text.
5. Air or sea: heading + intro, a toggle (Air freight / Sea freight) and 4 numbered factors.
6. Industries: heading + intro, a scrolling marquee of client names, then 3 big industry blocks (number + client count, h3, text, client chips, link, 3D scene placeholder) and 2 smaller "ALSO SHIPPED" blocks.
7. Testimonials: 2 quote cards.
8. Where we ship: heading, intro, 3 lanes, a link, map/3D placeholder.
9. Founder: Warris Sayed card with eyebrows, quote, "Call" + "About FlyHigh" buttons, photo placeholder.
10. FAQ: 6 questions as an accordion, "See all questions" link.
11. CTA: "Tell us what has to move" with "Get a quote" + "WhatsApp" buttons.
12. Footer (dark navy): "EVERYTHING WE DO" band with service links and a 3D placeholder, then company info, link columns (Services, Industries, Company), copyright, phone, email, Privacy, Terms.

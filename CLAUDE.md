# FlyHigh Freight homepage replica

Practice project: replicate the homepage of https://flyhigh-freight-redo.vercel.app as closely as possible. umang is learning by building this.

## How we work
- ONE step per prompt. Explain the plan in a few lines, build only what the prompt asks, then stop.
- Copy the reference as-is: same layout, spacing, type and colours. No redesign, no extra features.
- Homepage only. Links to other pages can point to "#".
- 3D scenes: all built now (see "3D scenes" below). The placeholder panel is only the loading and no-WebGL state: a rounded rectangle in #E4F2FB with a faint 1px #D8E0EA border and a small mono label like "3D: port scene", at the same size and position.
- Page text lives in the code (components/ and lib/). content.md is the original reference copy, kept for history: step 20 rewrote parts of it.
- Client logos / photos: use simple placeholders (initials in a circle, grey boxes). Don't hotlink assets from the reference site.

## Design rules: never use
These win over "copy the reference as-is", content.md, the design tokens and "Current state" below wherever they disagree. They cover code, copy, drawings and 3D scenes on every page. Some older instances are still on the site (audited in step 19) and go in later steps: do not add new ones or copy them.

1. Arrows on every button
2. Little dots between words (" · ")
3. Overused eyebrows (small labels above headings)
4. Cream backgrounds
5. One italic word in the headline
6. Sparkle icons
7. Everything in a card
8. The word "quiet"
9. Numbered sections
10. Pulsing green dots
11. Blurry glows behind the hero
12. Instrument Serif
13. Coloured left borders
14. Three icon cards in a row
15. Pills above the headline
16. The word "real"
17. Made-up stats
18. Two-word sentences
19. Sections fading in on scroll
20. Dithering

## Stack
Next.js 16 (App Router) in THIS folder, TypeScript, Tailwind CSS, motion (only for the dark mode switch), no src/ dir. next/font for fonts. Keep components small: components/sections/<Section>.tsx, components/ui/ for shared bits (Button, SectionHeading, Container).

## Design tokens (measured from the reference)
- Page background: #F3F6F9. Cards: #FFFFFF with 1px border #D8E0EA, radius ~12px.
- Text: ink #0C1B2E (headings, body); muted #47566E (paragraphs).
- Primary blue: #00629C (primary buttons, links). Dark navy #0F2742 (dark sections, footer). Light blue tint #E4F2FB (illustration backgrounds). Accent gold #BF9F62 (used sparingly, e.g. logo).
- Fonts: Archivo (headings, weight 700, tight letter spacing about -0.02em), IBM Plex Sans (body 16px / 1.6, buttons 15px weight 500), IBM Plex Mono (breadcrumbs, scene placeholders). No eyebrow labels above headings.
- Sizes: h1 68px / 1.08, h2 48px / 1.08. Homepage h3s use three sizes only: 36px (featured industries, 24px on phones), 24px (services, also shipped), 18px (steps, factors, lanes, questions).
- Buttons: radius 10px, height ~44px. Primary: bg #00629C, white text. Secondary: white bg, #0F2742 text, 1px border.
- Content width: about 1160px max, 20-24px side padding.

## Homepage sections (top to bottom)
1. Header: logo left (placeholder "FlyHigh" wordmark), links Services, Industries, Where we ship, About, Contact; "Get a quote" primary button right. Sticky, white-ish.
2. Hero: big h1 over ~6 short lines on the left, intro paragraph, buttons "Get a quote" + "See the services"; 3D port scene on the right; a row of 4 facts below under one rule (Pickup, Freight, IATA membership, ATA Carnets), no box, not styled as stats, then one line explaining "ATA Carnet" with a link to /resources/glossary#ata-carnet.
3. Services: 6 rows in two columns (ServiceRow), a rule above each: flat illustration on the left, then h3, text, "Read more". The whole row is the link, with a white hover and focus background.
4. Door to door: heading + intro, a wide 3D road scene (placeholder), then 5 step columns each with a top rule, bold "1. Pickup" title (a true sequence, so it keeps its numbers), text.
5. Air or sea: heading + intro, "Get a quote" button and two text links on the left; 4 factors in two plain columns.
6. Industries: heading + intro, then IndustryRows: 3 rows of 3D scene beside text (h3, text, client count, plain two-column list of names, link), and under a rule "We also ship auto parts, garments and merchandise." with 2 plain columns.
7. Testimonials: 2 large plain quotes (ClientQuote), a rule above each, name on the left on desktop. The one full-width pale blue band (bg-blue-wash) on the page.
8. Where we ship: heading, intro, 3 lanes, a link, map/3D placeholder.
9. Founder: portrait panel beside the heading "You deal with Warris Sayed", text, "Call" + "About FlyHigh" buttons. No outer box.
10. FAQ: 6 questions as an accordion, "See all questions" link.
11. CTA: "Tell us what has to move" with "Get a quote" + "WhatsApp" buttons.
12. Footer (dark navy): "One forwarder for..." band with service links and a 3D placeholder, then company info, link columns (Services, Industries, Company), copyright, phone, email, Privacy, Terms.

## Current state (after step 22a-2)
All 23 pages of the reference are built. They matched it up to step 18; since step 20 the design rules take the site away from it on purpose. So the "Homepage only" and "#" rules above no longer apply; Every page is fully static (`npm run build` shows ○), unknown URLs return a real 404 with app/not-found.tsx, and no `href="#"` is left except the skip link to #main.

Pages: / · /services + 6 /services/[slug] (air, sea, customs, warehouse, carnet, road) · /industries + 5 /industries/[slug] (films-entertainment, engineering, pharmaceuticals, automotive, apparel-textiles) · /routes · /about · /contact · /quote · /track · /resources/faq · /resources/glossary · /legal/privacy · /legal/terms.

Homepage layout (steps 21 to 21d): no cards. Only the navy CTA band is boxed. Sections are 96px apart (128px from lg), a darker `border-rule` rule opens each group and pale `border-line` rules separate the rows inside it. The gap between industry rows must stay clearly smaller than the gap between sections. The CTA heading (48px) is larger than the footer band heading (36px) on every page. /industries still uses the old boxed IndustryBlocks until step 22: switch it to IndustryRows headingLevel="h2" there, then delete IndustryBlocks, IndustryBlock and ClientChip. The homepage has no client marquee any more; /industries still shows it: delete ClientMarquee, its CSS in globals.css, clientLogos and allClients there too.

Service pages (steps 22a, 22a-2): no cards either. Every section is a SplitSection (components/ui): a `border-rule` rule, h2 on the left with an optional note, its list on the right. /services: three groups (serviceGroups in lib/services.ts) of ServiceRows with drawings, then NotSure. /services/[slug]: hero, DetailSection with `plainAside`, one blue "What to send us" panel, "Who uses it" and "Other services" (RelatedLinks, LinkList), CTA. Inner-page h2s are 36px, h3s 24px, link rows 18px. Client names under "Who uses it" are clients of that industry: never write that they used the service. The other inner pages (industries, about, contact, routes, glossary) still have cards: DetailSection without `plainAside`, LinkCardSection and the rest go in a later part of step 22.

Asking for a quote: service pages link to /quote?service=<slug> (quoteHref) and to WhatsApp with a typed first line (serviceWhatsappHref). QuoteForm reads the address in the browser only, so /quote stays static. The main menu marks the current section (NavLink).

Jargon: explain a term in plain words the first time it appears on a page. In lib/services.ts, `[break bulk]` in square brackets becomes a glossary link and `[sea freight](/services/sea)` a page link (GlossaryText); use `plainText()` where markup cannot go, such as meta descriptions. `glossaryHref()` in lib/glossary.ts throws when the glossary has no such entry, so a wrong term fails the build. CarnetNote is the one-line ATA Carnet explanation.

Customs wording, everywhere: FlyHigh "arranges" customs at both ends; its partners clear at the destination.

### Dark mode (step 21b)
- data-theme on <html> is the one source of truth. lib/theme.ts has the inline <head> script (saved choice in localStorage "theme", else the system setting) and switchTheme(), the circle wipe with View Transitions (instant without the API or with reduced motion). components/ui/ThemeSwitch.tsx wraps SquishSwitch.tsx (React Bits, uses `motion`).
- Colours: only use the tokens in globals.css, each has a light and a dark value. No `bg-white`, `text-navy` or hex colours for page surfaces and text: use `bg-card`, `text-navy-ink` (navy as text), `bg-action` / `bg-action-hover` (button fills under white text), `text-blue-deep` (links only, it is light in dark mode), `text-error`, `border-field-line`. `bg-navy` with white text works in both. The `art-*` tokens colour the flat drawings.
- Colours are in `@theme static`, not `@theme inline`: inline would bake the light values into the classes.
- The 3D scenes keep their daytime colours in dark mode; night versions are a later step.

Things that are easy to break:
- next.config has cacheComponents + partialPrefetching. The two [slug] pages export `ensureStatic = "navigation"` and await params at the top (no Suspense), so they prerender in full. proxy.ts rewrites unknown slugs to the 404 page so the first request gets status 404 with real HTML. Run `npx next typegen` after adding a route.
- Tailwind `text-xs` / `text-lg` / `text-base` set their own line-height. Where the reference only sets a font size (mono labels, lead paragraphs, form fields), use `text-[12px]`, `text-[1.125rem]`, `text-[16px]` so the body's 1.6 line-height applies.
- SEO: lib/site.ts holds SITE_URL (a placeholder: change it there only), the default title/description, and pageMetadata() which every page uses (canonical, Open Graph, Twitter, share image). app/robots.ts, app/sitemap.ts, app/icon.tsx, app/apple-icon.tsx and app/opengraph-image.tsx are generated from it.
- The quote form never posts anywhere: it builds WhatsApp / mailto links client-side, like the reference.

### 3D scenes
Every scene of the reference is built (steps 13 to 17). `<ScenePlaceholder>` (components/ui/ScenePlaceholder.tsx, aria-hidden) is used only inside SceneCanvas, as the loading and no-WebGL state; the labels below are what it shows. In lib/industries.ts `scene` is a key (film, factory, chemicals, autoParts, garments) for components/three/IndustryScene.tsx; in lib/services.ts it is a key (air, sea, customs, warehouse, carnet, road) for components/three/HeroScene.tsx, which also has the five overview heroes (services, industries, about, contact, track). PageHero takes the scene as a node.
| Page | Where | Label |
| --- | --- | --- |
| / | Hero | 3D: port scene (components/three/scenes/PortScene.tsx) |
| / | Door to door | 3D: road with 5 steps (components/three/scenes/RoadScene.tsx) |
| / and /industries | Industry blocks (3 big + 2 "Also shipped") | 3D: film set, 3D: factory, 3D: chemical plant, 3D: auto parts, 3D: garments (scenes/FilmScene, FactoryScene, ChemicalScene, AutoPartsScene, GarmentScene) |
| / | Where we ship | 3D: globe (scenes/GlobeScene.tsx, wrapper LaneGlobe.tsx) |
| /services | Hero | 3D: services overview (scenes/ServicesScene.tsx: the homepage port, with lorries circling the quay) |
| /services/[slug] | Hero | 3D: air freight, 3D: sea freight, 3D: customs clearance, 3D: warehouse, 3D: ATA Carnet, 3D: road transport (scenes/AirScene, SeaScene, CustomsScene, WarehouseScene, CarnetScene, DepotScene) |
| /industries | Hero | 3D: industries overview (same scene as the warehouse service) |
| /industries/[slug] | Hero | same five scenes as the industry blocks |
| /routes | Hero (square) | 3D: globe (same scene) |
| /about | Hero | 3D: about (same scene as air freight) |
| /contact | Hero | 3D: contact (same scene as road transport) |
| /track | Hero | 3D: tracking (scenes/TrackScene.tsx: SeaScene with other containers) |
| every page | Footer "Everything we do" band | 3D: footer scene (scenes/FooterScene.tsx, wrapper FooterBand.tsx) |

How a scene is built (components/three/), so every later scene looks and behaves the same:
- look.ts: PALETTE, CAMERA (orthographic, 40° elevation, -23° azimuth; the reference is perspective, this is the closest ortho match), FIT and LIGHTS. Lights are tuned so a lit top face shows its palette colour. No three import.
- Framing is automatic: every scene passes `bounds` (its ground box, pulled in by rounded corners) to Stage, and fitCamera() zooms so the ground fills the box's width and sits FIT.drop below the middle, as on the reference. Never hand-tune zoom per scene.
- parts.tsx: low-poly parts made of shared boxes/cylinders and cached flat-shaded Lambert materials: Box, Cyl, Platform (rounded slab), Container (BOX sizes), ContainerStack, Truck (cargoRef), Plane, LampPost, Worker, Bollard, Crane (trolley/hoist/load refs, GANTRY sizes), Ship (shipRowX, SHIP_DECK), Warehouse, Building, Booth, DocumentBoard (stampRef), Barrier (armRef), Tree, Crate, Forklift (loadRef), Cone, DrumPallet, LiquidTank, EdgedCase, ClothesRail, Lorry (a Truck baked into one mesh, centred, at yard scale), Parcel, Freighter (parked cargo plane), Clapperboard (armRef), Rock. A Truck without `containerColor` is a flatbed whose children are its load. Heights are sized so they read like the reference on screen with this camera.
- merge.tsx: `<Static>` bakes everything inside it into one or two vertex-coloured meshes. Merged geometry is cached by content and reused when a scene reopens, so any geometry a part makes itself must go through `shared(key, make)` in parts.tsx (a new one per mount would never hit the cache and make it grow). One baked material per scene, never one for all scenes (that keeps closed renderers in memory). Wrap all non-moving parts in it; mark moving groups `userData={{ dynamic: true }}` so they're left alone. The port scene went from 291 to 26 draw calls per frame.
- yard.tsx: what the industry scenes and the service heroes share: the 16 x 10 slab (YardGround), the drifting camera (Yard: `from` is "left", "right" or an exact angle, `fit` other margins), and lorries going up and down the road (RoadTrip). Their keyframe times count from the first frame: use yardTime().
- circuit.ts: a rounded-rectangle track for lorries and tugs (`circuit({...}).at(distance)`). unloading.tsx: UnloadingCrane, a crane setting boxes from a ship on the quay. port.tsx: PortGround, the still part of the port scene, shared by PortScene and ServicesScene.
- Moving groups also get their own `<Static>` inside, so they draw in one or two calls and no shared material keeps a closed scene's renderer in memory.
- pins.tsx: HTML links pinned to points in a scene (the footer's six service pins, md and up).
- Globe: arcs come from `places` in lib/lanes.ts, plus `otherPlaces` (arcs the reference shows that belong to no lane). Land dots are in landDots.ts, made from Natural Earth 1:110m land (public domain). Not linked to the lane list, like the reference.
- `<Static single>` bakes into one mesh instead of two; use it for small moving things.
- motion.tsx: one SceneClock per scene; `useSceneFrame(t => ...)` with `loop()` / `ease()` / `track()` (keyframes). The clock only runs while frames draw, and stays at STILL_TIME under prefers-reduced-motion.
- Stage.tsx: the shared Canvas (transparent, `flat`, soft shadows, dpr [1, 2], or [1, 1.5] up to 767px wide, frameloop "always" only when on screen and motion is allowed, else "demand"; "never" until the shaders have compiled in the background; only visible meshes are compiled). `resize={{ scroll: false }}` matters: without it scenes do not open until scrolling stops. A scene is `export default function XScene(props: SceneProps) { return <Stage {...props} bounds={...}>...</Stage> }`. Optional per scene: `view` (another camera angle), `fit` (other margins) and `sway` (slow camera drift); the road scene uses all three, the hero none.
- SceneCanvas.tsx: client wrapper with no three import. It queues the scene 900px before it scrolls in, pauses it off screen, closes it (freeing its WebGL context) when it is over 1300px away or its page is left, and keeps the ScenePlaceholder underneath until the first frame (no layout shift). With no WebGL, or if the scene errors, the placeholder stays.
- openQueue.ts: scenes open one at a time, after the page's load event and in idle time (100 ms at most: while scrolling the browser is never idle, and longer waits leave placeholders on screen). A turn ends when the scene has mounted (`onMounted`), not when it has drawn, or after 4 s if it failed.
- Each opening of a scene has its own number (`session` in SceneCanvas): the scene is keyed by it and "ready" belongs to it. Do not go back to a plain `ready` boolean: when React merged a close and a reopen, the box stayed visible behind a running scene.
- WebGL contexts: one Canvas per scene, not a shared drei `<View>` canvas (that one is page-sized and fixed, so scenes lag behind while scrolling). Closing far-away scenes kept at most 5 contexts alive in the scroll tests on the homepage and 3 on /industries.
- A wrapper per scene (e.g. HeroPortScene.tsx) does `dynamic(() => import("./scenes/X"), { ssr: false })` and renders `<SceneCanvas label="3D: ..." className=<same size classes as the placeholder> scene={X} />`. three.js (~245 KB gzip) loads only in that lazy chunk.
- Known console line: "THREE.Clock: This module has been deprecated" comes from inside @react-three/fiber 9.8, not our code.

Not 3D: the service and about-page drawings are hand-drawn SVGs (components/illustrations/), and Warris Sayed's photo is a grey placeholder in components/ui/Portrait.tsx.

### Code layout
- app/: one folder per route (page.tsx + metadata), plus layout.tsx (header, footer, fonts, skip link), not-found.tsx, robots.ts, sitemap.ts, icon/apple-icon/opengraph-image.tsx. proxy.ts at the root.
- components/sections/: page sections. Shared across pages: PageHero, DetailSection, LinkCardSection, InfoColumns, IndustryBlocks, LegalPage, Cta, Header, Footer. Page-specific ones sit in subfolders (service/, services/, industry/, about/, contact/, quote/, routes/).
- components/ui/: small shared pieces (Button, Container, SectionHeading, Card classes, TextLink, LinkList, GlossaryText, CarnetNote, SplitSection, NavLink, TickList, Breadcrumb, ScenePlaceholder, Portrait, MobileMenu, FaqItem, cards and chips).
- components/three/: the 3D foundation and scenes (see "3D scenes" above).
- components/illustrations/: the flat SVG drawings.
- lib/: all data and settings: services.ts, industries.ts, testimonials.ts, lanes.ts, faq.ts, glossary.ts, contact.ts (phone, email, WhatsApp and Maps links), site.ts (URL, SEO), brandImage.tsx (icon and share-image drawing).

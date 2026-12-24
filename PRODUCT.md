# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: exporters and importers in India with goods to move, deciding whether to contact FlyHigh. Their job here is to understand what FlyHigh handles and send a quote request.

The site also has pages for clients in film and entertainment, engineering, and chemicals and pharmaceuticals, for exporters and importers of auto parts and garments, and for existing clients asking where a shipment is.

## Product Purpose

A website for FlyHigh Freight Services, a freight forwarder in Mumbai. It explains the services, the industries served and where FlyHigh ships, and leads to a quote request by WhatsApp, email or phone.

The project is a pitch or portfolio piece, built by umang while learning. Whether it goes live as FlyHigh's own site is undecided.

## Positioning

One team, door to door: the same company collects the goods, handles customs at both ends (with partners abroad), ships by air or sea, and delivers. The client deals with one company that is answerable throughout.

## Operating Context

- Visitors weigh up air against sea, and need to know what details to send: the goods, weight and size, the two places, and the date.
- The quote form posts nowhere. It builds a WhatsApp message or an email that the visitor sends from their own app.
- There is no online tracking. The tracking page tells clients to message or call with their reference.
- The office is at Arjun House, Sahar Cargo, Andheri East, Mumbai, next to the international air cargo complex.

## Capabilities and Constraints

- Six services: air freight, sea freight, customs clearance, warehousing, ATA Carnet, transport.
- 23 pages plus a 404 page. Every page is static and must stay fast.
- Next.js, TypeScript, Tailwind CSS and three.js. No new libraries, rendering setups or other big architecture changes without umang's OK.
- The 3D scenes stay as they are. The frames around them may change.
- Page text lives in the code (components/ and lib/). CLAUDE.md records how the project works.
- The site publishes no rates or transit times.

## Brand Commitments

- Name: FlyHigh Freight Services. The logo is a placeholder wordmark.
- The 20 "Design rules: never use" in CLAUDE.md are binding on code, copy, drawings and 3D.
- Copy is plain and short.

## Evidence on Hand

- FlyHigh's own claims, kept as worded: formed in 2017, serves businesses in over 100 countries, certified IATA member, on the FICCI panel for ATA Carnets, guaranteed space with most airlines, among the faster growing logistics companies. They have not been independently checked.
- 22 named clients in lib/industries.ts, and two client quotes in lib/testimonials.ts that must not be reworded.
- Missing: client logos, a photo of Warris Sayed, the final logo and the public web address. All are placeholders. Do not invent them, or new figures, clients or quotes.

## Product Principles

1. Show one team carrying a shipment from pickup to delivery.
2. Make asking for a quote easy from anywhere on the site.
3. State only what FlyHigh has claimed or the project can show.
4. Use plain words a first-time shipper understands.

## Accessibility & Inclusion

No formal standard has been set. The site supports keyboard use, reduced motion, screen readers and phones from 375px wide, and future work must keep that.

/*
 * The five industries. Drives the homepage blocks, the /industries overview,
 * the /industries/[slug] pages, the footer links and "Who uses it" on the
 * service pages. Page text is copied word for word from the reference industry
 * pages; `summary`, `clients` and `linkText` match content.md.
 */

import { type Testimonial, testimonials } from "@/lib/testimonials";

export type IndustrySlug =
  | "films-entertainment"
  | "engineering"
  | "pharmaceuticals"
  | "automotive"
  | "apparel-textiles";

/** The 3D scenes in components/three/IndustryScene.tsx. */
export type IndustrySceneKey = "film" | "factory" | "chemicals" | "autoParts" | "garments";

/** Service slugs from lib/services.ts. */
type ServiceSlug = "air" | "sea" | "customs" | "warehouse" | "carnet" | "road";

export type Industry = {
  slug: IndustrySlug;
  name: string;
  /** One-line blurb used on cards and blocks. */
  summary: string;
  /** Hero paragraph; the reference also uses it as the meta description. */
  intro: string;
  /** Its 3D scene (hero, homepage and overview blocks). */
  scene: IndustrySceneKey;
  /** "How we ship for…" link text on the homepage and overview. */
  linkText: string;
  /** Big block with client chips (true) or a smaller "Also shipped" card (false). */
  featured: boolean;
  howWeHandleIt: string[];
  /** Named clients. Empty for the "Also shipped" industries. */
  clients: string[];
  quote?: Testimonial;
  services: ServiceSlug[];
};

export const industries: Industry[] = [
  {
    slug: "films-entertainment",
    name: "Film and entertainment",
    summary: "Shoot equipment out of India and back, on an ATA Carnet.",
    intro:
      "A shoot abroad means cameras, lights and grip crossing borders on fixed dates, then coming home. FlyHigh moves equipment for production houses and international event organisers.",
    scene: "film",
    linkText: "How we ship for film and entertainment",
    featured: true,
    howWeHandleIt: [
      "Most of this cargo travels on an ATA Carnet, the document that lets professional equipment leave India and return without duty at each border. FlyHigh is on the FICCI panel for obtaining carnets and clears them both ways.",
      "Dates on a shoot don't move, so equipment usually flies. We pick up from the rental house or the studio round the clock and deliver to the location through our partner in that country.",
    ],
    clients: [
      "Viacom 18 Media Pvt Ltd",
      "Star India Ltd",
      "Panorama Studios P. Ltd",
      "Kabir Khan Films Pvt Ltd",
      "Rohit Shetty Picturez LLP",
      "Salman Khan Films",
      "Madras Talkies",
      "Chalkboard Entertainment LLP",
      "E-factor Adventures",
    ],
    services: ["carnet", "air", "customs"],
  },
  {
    slug: "engineering",
    name: "Engineering goods",
    summary: "Machinery and industrial goods, imported and exported.",
    intro:
      "Engineering cargo is heavy, often oversized, and expensive to damage. FlyHigh ships machinery, components and industrial goods by sea and by air for manufacturers across India.",
    scene: "factory",
    linkText: "How we ship for engineering goods",
    featured: true,
    howWeHandleIt: [
      "One client imported a polymer machine from China and needed its precision kept intact through the journey. We handled it door to door, and his account of it is below.",
      "Loads that do not fit a standard container go as break bulk or on special equipment. We arrange customs clearance at both ends, and delivery to the factory floor is part of the same job.",
    ],
    clients: [
      "Galco Extrusions Pvt Ltd",
      "Orange Electrodes Industries",
      "Amararaja Battery",
      "Fuji Electric Consul Neowatt P. Ltd",
      "Vama Industries Ltd",
      "Shalaka Shafts Pvt Ltd",
      "AR Power Solutions India",
      "NHB Ball & Roller Ltd",
    ],
    quote: testimonials.ameeth,
    services: ["sea", "customs", "road"],
  },
  {
    slug: "pharmaceuticals",
    name: "Chemicals and pharmaceuticals",
    summary: "Regulated goods, with paperwork that has to be right first time.",
    intro:
      "Chemical and pharmaceutical shipments carry more documents than most cargo and less room for error. FlyHigh forwards for manufacturers and exporters in both industries.",
    scene: "chemicals",
    linkText: "How we ship for chemicals and pharmaceuticals",
    featured: true,
    howWeHandleIt: [
      "Our customs brokers prepare the import and export documentation and stay with the consignment through examination and release. Where the product needs it, storage can be part of a clean room or temperature-controlled supply chain.",
      "Tell us what the product is and how it must be kept. We'll say which mode suits it and what the paperwork will need.",
    ],
    clients: [
      "Atul Ltd",
      "Vertellus Specialties Pvt Ltd",
      "PI Industries Ltd",
      "Gem Aromatics Pvt Ltd",
      "Rajiv Plastic Industries",
    ],
    services: ["customs", "warehouse", "air"],
  },
  {
    slug: "automotive",
    name: "Auto parts",
    summary: "Parts and components for exporters and importers.",
    intro:
      "Auto parts move in steady volumes against production schedules. FlyHigh takes on parts and component shipments for exporters and importers, by sea for planned stock and by air when a line is waiting.",
    scene: "autoParts",
    linkText: "How we ship auto parts",
    featured: false,
    howWeHandleIt: [
      "Regular volumes go in full containers of 20 or 40 feet. Smaller lots share a container and pay for the space they use. Our own closed-body trucks collect from the plant round the clock.",
      "We arrange customs at both ends, our partners clear at the destination, and the goods are delivered to the buyer's door. Tell us the route and the volumes and we'll plan the movement with you.",
    ],
    clients: [],
    services: ["sea", "air", "road"],
  },
  {
    slug: "apparel-textiles",
    name: "Garments and merchandise",
    summary: "Seasonal goods that have to reach the shelf on a date.",
    intro:
      "Garments and merchandise are shipped against a season or a launch, so the date matters as much as the rate. FlyHigh takes on garment and merchandise shipments for exporters and importers.",
    scene: "garments",
    linkText: "How we ship garments and merchandise",
    featured: false,
    howWeHandleIt: [
      "Planned orders go by sea, in a container of your own or a shared one. When a date is at risk the goods fly, and we hold space with most airlines for that.",
      "Goods can wait in insured warehousing until the rest of an order is ready, then ship together. We handle the export documents and arrange customs clearance at both ends.",
    ],
    clients: [],
    services: ["air", "sea", "warehouse"],
  },
];

/** Every client across the three featured industries, in order (22 names). */
export const allClients = industries.flatMap((i) => i.clients);

/**
 * Clients the reference shows with a logo (an 84x48 box; "dark" sits on navy).
 * We draw a placeholder in that box instead of the logo. The rest get an initials mark.
 */
export const clientLogos: Record<string, "light" | "dark"> = {
  "Viacom 18 Media Pvt Ltd": "light",
  "Star India Ltd": "light",
  "Panorama Studios P. Ltd": "light",
  "Salman Khan Films": "light",
  "E-factor Adventures": "light",
  "Fuji Electric Consul Neowatt P. Ltd": "light",
  "NHB Ball & Roller Ltd": "light",
  "Rajiv Plastic Industries": "light",
  "Vama Industries Ltd": "light",
  "Amararaja Battery": "dark",
  "Atul Ltd": "light",
  "Gem Aromatics Pvt Ltd": "light",
  "PI Industries Ltd": "light",
};

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function industryHref(slug: IndustrySlug) {
  return `/industries/${slug}`;
}

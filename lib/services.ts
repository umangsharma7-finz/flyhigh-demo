/*
 * The six services. Drives the homepage cards, the footer links and the
 * /services/[slug] pages. Page text is copied word for word from the reference
 * service pages, then edited in steps 20 and 22a. [Brackets] mark a glossary link and
 * [text](/path) a link to a page (GlossaryText); `summary` is the homepage row text.
 * Industry data lives in lib/industries.ts.
 */

import { whatsappHref } from "@/lib/contact";
import { plainText } from "@/lib/glossary";
import type { IndustrySlug } from "@/lib/industries";

export type ServiceSceneKey = "air" | "sea" | "customs" | "warehouse" | "carnet" | "road";

export type Service = {
  slug: string;
  name: string;
  /** The h1 of its page. */
  heading: string;
  /** The name as it reads inside a sentence: "I'd like to ask about ...". */
  inSentence: string;
  /** Homepage row text, also under "Other services". */
  summary: string;
  /** When you need it: the row text on /services. */
  neededFor: string;
  /** Hero paragraph; the reference also uses it as the meta description. */
  intro: string;
  /** The 3D scene in the hero (components/three/HeroScene.tsx). */
  scene: ServiceSceneKey;
  howItWorks: string[];
  covered: string[];
  sendUs: string[];
  /** Industries listed under "Who uses it". */
  usedBy: IndustrySlug[];
};

export const services: Service[] = [
  {
    slug: "air",
    name: "Air freight",
    heading: "Air freight from Mumbai",
    inSentence: "air freight",
    summary: "Space on most airlines, booked from Mumbai's cargo complex.",
    neededFor: "For urgent orders, high-value goods and anything that can't sit at sea for weeks.",
    intro:
      "FlyHigh moves urgent cargo by air. We have tie-ups with most airlines and book guaranteed space at competitive rates.",
    scene: "air",
    howItWorks: [
      "We collect from your door in our own closed-body trucks and arrange export customs. The goods fly in space we've booked, and our partner at the destination clears them and delivers.",
      "Air freight suits urgent orders, high-value goods and anything that can't sit at sea for weeks. If you're not sure, tell us the delivery date and we'll price air and [sea freight](/services/sea) side by side.",
      "Our office is in Arjun House at Sahar Cargo, next to Mumbai's international air cargo complex. FlyHigh is a certified member of IATA, the airlines' trade association.",
    ],
    covered: [
      "Export and import by air",
      "Guaranteed space with most airlines",
      "Pickup round the clock by closed-body truck",
      "Customs clearance arranged at origin and destination",
      "[Tracking](/track) and documents through to delivery",
    ],
    sendUs: [
      "What the goods are",
      "Number of pieces, with the weight and size of each",
      "Pickup address and the destination airport or door",
      "The date it has to arrive",
    ],
    usedBy: ["films-entertainment", "pharmaceuticals", "automotive", "apparel-textiles"],
  },
  {
    slug: "sea",
    name: "Sea freight",
    heading: "Sea freight from Mumbai",
    inSentence: "sea freight",
    summary: "20 and 40 foot containers, part loads, break bulk and special equipment.",
    neededFor: "For heavy, bulky or planned shipments, in a full container, a shared one, or as separate pieces.",
    intro:
      "Sea freight is the economical way to move heavy, bulky or planned shipments. FlyHigh books guaranteed space with the major shipping lines.",
    scene: "sea",
    howItWorks: [
      "We collect your goods, arrange the loading and book the sailing. Containers are loaded and unloaded ([stuffing and destuffing]) at ports and at [inland container depots], which are customs sites away from the port. We arrange customs at both ends, and the goods go to the door of the [consignee], the person or company receiving them.",
      "You can take a full container of your own, in 20 foot or 40 foot, or share one and pay for the space you use. Cargo that does not fit in a container goes as [break bulk], loaded on the ship as separate pieces, or on special equipment.",
      "If the date is tight, ask about [air freight](/services/air) too. We'll price both side by side.",
    ],
    covered: [
      "Full container loads: 20 foot and 40 foot",
      "Part loads that share a container (LCL)",
      "Break bulk and special equipment",
      "Stuffing and destuffing at ports and inland depots",
      "Door to door, with clearance arranged at both ends",
    ],
    sendUs: [
      "What the goods are",
      "Total weight and volume, or how many containers",
      "Port of loading and port of discharge",
      "Whether you need pickup, delivery and clearance too",
    ],
    usedBy: ["engineering", "automotive", "apparel-textiles"],
  },
  {
    slug: "customs",
    name: "Customs clearance",
    heading: "Customs clearance for imports and exports",
    inSentence: "customs clearance",
    summary: "Documents, examination and brokers for imports and exports.",
    neededFor: "For import and export paperwork, examination and release, handled by our customs brokers.",
    intro:
      "Customs clearance is where most shipments get delayed. Our customs brokers handle the import and export paperwork and stay with it until it's released.",
    scene: "customs",
    howItWorks: [
      "Send us the documents and our brokers prepare the import or export paperwork. We cart the goods in by road, receive them, and stay with them through examination until customs releases them.",
      "Where a container has to be loaded or unloaded ([stuffing and destuffing]), we do it at the port, at [inland container depots], which are customs sites away from the port, or at the customs warehouse.",
      "We clear consignments that come by sea, land and air. The aim is a shorter lead time and the correct duty paid, with compliance handled by people who do this work every day.",
    ],
    covered: [
      "Import and export documentation",
      "Carting (bringing goods in by road) and receiving",
      "Examination of shipments",
      "Clearance at ports, airports and inland depots",
      "Clearance at the destination through our partners",
    ],
    sendUs: [
      "Commercial invoice and packing list",
      "What the goods are, with the [HS code], the customs code for the product, if you have it",
      "Port or airport of arrival or departure",
      "Your import export code details",
    ],
    usedBy: ["films-entertainment", "engineering", "pharmaceuticals"],
  },
  {
    slug: "warehouse",
    name: "Warehousing",
    heading: "Insured warehousing for your cargo",
    inSentence: "warehousing",
    summary: "Insured storage, space at inland depots, and temperature-controlled rooms.",
    neededFor: "For goods that need insured storage, checked on every entry and exit, or a temperature-controlled room.",
    intro:
      "Warehousing for goods waiting on a vessel, an order or the rest of a consignment. FlyHigh arranges insured private storage with checks on every entry and exit.",
    scene: "warehouse",
    howItWorks: [
      "Your goods go into insured private storage, or straight to space at the [inland container depots], which are customs sites away from the port. They can wait there until the rest of a consignment is ready, then ship together.",
      "Storage and consolidation centres are placed to serve a wide range of industries. For goods that need it, warehousing can be part of a clean room or temperature-controlled supply chain. Tell us what the product needs and for how long.",
    ],
    covered: [
      "Insured private warehousing",
      "Storage at inland container depots",
      "Entry and exit checks on all goods",
      "Small loads combined before shipping (consolidation)",
      "Clean room and temperature-controlled storage",
    ],
    sendUs: [
      "What the goods are and how they are packed",
      "How much space, and for how long",
      "Any temperature or handling needs",
      "Where the goods come from and go next",
    ],
    usedBy: ["pharmaceuticals", "apparel-textiles"],
  },
  {
    slug: "carnet",
    name: "ATA Carnet",
    heading: "ATA Carnets for travelling equipment",
    inSentence: "an ATA Carnet",
    summary: "Film, event and exhibition equipment out of India and back on one document.",
    neededFor: "For film, event and exhibition equipment that leaves India and comes back.",
    intro:
      "An [ATA Carnet] is a customs document that lets equipment leave India for a shoot, an event or an exhibition and come back without duty being paid at each border. FlyHigh clears carnet shipments for both import and export.",
    scene: "carnet",
    howItWorks: [
      "FlyHigh is on the panel of FICCI for obtaining the ATA Carnet for shipments going out of India. We prepare the carnet, move the equipment, and clear it out and back in.",
      "Production houses use it for cameras, lights and grip that travel for a foreign schedule. Event organisers and exhibitors use it for stands, samples and show equipment.",
    ],
    covered: [
      "Obtaining the carnet through FICCI",
      "Export clearance on the carnet",
      "Clearance on return to India",
      "Carnet imports for equipment visiting India",
      "Air or sea movement of the equipment",
    ],
    sendUs: [
      "A list of the equipment, with serial numbers and values",
      "The countries it will visit and the dates",
      "When it has to leave and when it returns",
      "Whether it travels by air or by sea",
    ],
    usedBy: ["films-entertainment"],
  },
  {
    slug: "road",
    name: "Transport",
    heading: "Road transport with our own trucks",
    inSentence: "road transport",
    summary: "Our own closed-body trucks, with pickup round the clock.",
    neededFor: "For the first and last legs, with pickup round the clock in our own closed-body trucks.",
    intro:
      "Road transport covers a shipment's first and last legs. FlyHigh runs its own fleet of closed-body trucks and picks up round the clock.",
    scene: "road",
    howItWorks: [
      "We collect your goods round the clock and take them to the airport or the port. If they clear customs inland first, our trucks bring them on to the international airport.",
      "Import cargo is carried from the point of discharge, where it comes off the ship or plane, to inland destinations, with our overseas partner handling the other end.",
      "Add freight and clearance, and it's one [door-to-door movement](/#door-to-door) with one company answerable for it.",
    ],
    covered: [
      "Pickup round the clock",
      "Own fleet of closed-body trucks",
      "Cleared air cargo from inland to the airport",
      "From the point of discharge to inland destinations",
      "Door-to-door delivery",
    ],
    sendUs: [
      "Pickup and delivery addresses",
      "What the goods are, with weight and size",
      "When the cargo is ready",
      "Whether it connects to a flight or a sailing",
    ],
    usedBy: ["engineering", "automotive"],
  },
];

/** The services as a shipper thinks of them, for /services. */
export const serviceGroups = [
  { title: "Moving the goods", slugs: ["air", "sea", "road"] },
  { title: "Customs", slugs: ["customs", "carnet"] },
  { title: "Storage", slugs: ["warehouse"] },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function serviceHref(slug: string) {
  return `/services/${slug}`;
}

/** The quote form with this service already chosen. */
export function quoteHref(service: Service) {
  return `/quote?service=${service.slug}`;
}

/** WhatsApp with a first line about this service already typed. */
export function serviceWhatsappHref(service: Service) {
  return whatsappHref(`Hello, I'd like to ask about ${service.inSentence}.`);
}

/** WhatsApp with the "What to send us" list typed as lines to fill in. */
export function sendListWhatsappHref(service: Service) {
  const lines = service.sendUs.map((item) => `${plainText(item)}: `);
  return whatsappHref([`Hello, I'd like a quote for ${service.inSentence}.`, "", ...lines].join("\n"));
}

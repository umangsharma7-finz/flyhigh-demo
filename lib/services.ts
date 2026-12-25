/*
 * The six services. Drives the homepage cards, the footer links and the
 * /services/[slug] pages. Page text is copied word for word from the reference
 * service pages, with [brackets] round terms that link to the glossary (GlossaryText); `summary` is the homepage card text from content.md.
 * Industry data lives in lib/industries.ts.
 */

import type { IndustrySlug } from "@/lib/industries";

export type ServiceSceneKey = "air" | "sea" | "customs" | "warehouse" | "carnet" | "road";

export type Service = {
  slug: string;
  name: string;
  /** Homepage card text. */
  summary: string;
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
    summary: "Space on most airlines, booked from Mumbai's cargo complex.",
    intro:
      "Air freight from Mumbai for urgent cargo. FlyHigh has tie-ups with most airlines and books guaranteed space at competitive rates.",
    scene: "air",
    howItWorks: [
      "Our office is in Arjun House at Sahar Cargo, next to Mumbai's international air cargo complex. Our own trucks carry cargo cleared inland to the airport, so one team handles it from your door to the aircraft.",
      "Air freight suits urgent orders, high-value goods and anything that can't sit at sea for weeks. If you're not sure, tell us the delivery date and we'll price air and sea side by side.",
    ],
    covered: [
      "Export and import by air",
      "Guaranteed space with most airlines",
      "Pickup round the clock by closed-body truck",
      "Customs clearance arranged at origin and destination",
      "Tracking and documents through to delivery",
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
    summary: "20 and 40 foot containers, part loads, break bulk and special equipment.",
    intro:
      "Sea freight is the economical way to move heavy, bulky or planned shipments. FlyHigh books guaranteed space with the major shipping lines.",
    scene: "sea",
    howItWorks: [
      "You can take a full container of your own, in 20 foot or 40 foot, or share one and pay for the space you use. Cargo that does not fit in a container goes as [break bulk], loaded on the ship as separate pieces, or on special equipment.",
      "We arrange the loading and unloading of containers ([stuffing and destuffing]) at ports and [inland container depots], which are customs sites away from the port, and the customs work at both ends. The same team then delivers to the door of the [consignee], the person or company receiving the goods.",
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
    summary: "Documents, examination and brokers for imports and exports.",
    intro:
      "Customs clearance is where most shipments get delayed. Our customs brokers handle the import and export paperwork and stay with it until it's released.",
    scene: "customs",
    howItWorks: [
      "The work covers customs documentation, carting and receiving the goods, examination of the shipment, and the loading and unloading of containers ([stuffing and destuffing]) at ports, [inland container depots] and the customs warehouse. Inland depots are customs sites away from the port.",
      "We clear consignments that come by sea, land and air. The aim is a shorter lead time and the correct duty paid, with compliance handled by people who do this work every day.",
    ],
    covered: [
      "Import and export documentation",
      "Carting and receiving of goods",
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
    summary: "Insured storage, space at inland depots, and temperature-controlled rooms.",
    intro:
      "Warehousing for goods waiting on a vessel, an order or the rest of a consignment. FlyHigh arranges insured private storage with checks on every entry and exit.",
    scene: "warehouse",
    howItWorks: [
      "There is also space at the [inland container depots], customs sites away from the port, for goods carted straight there. Storage and consolidation centres are placed to serve a wide range of industries.",
      "For goods that need it, warehousing can be part of a clean room or temperature-controlled supply chain. Tell us what the product needs and for how long.",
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
    summary: "Film, event and exhibition equipment out of India and back on one document.",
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
    summary: "Our own closed-body trucks, with pickup round the clock.",
    intro:
      "Road transport covers a shipment's first and last legs. FlyHigh runs its own fleet of closed-body trucks and picks up round the clock.",
    scene: "road",
    howItWorks: [
      "Air cargo that has been cleared by customs in the [hinterland], the inland area an airport serves, is carried to the international airport. Import cargo is carried from the point of discharge, where it comes off the ship or plane, to inland destinations, with our overseas partner handling the other end.",
      "Add freight and clearance, and it's one door-to-door movement with one company answerable for it.",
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

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function serviceHref(slug: string) {
  return `/services/${slug}`;
}

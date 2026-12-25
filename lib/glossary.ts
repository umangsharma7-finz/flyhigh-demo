/** Freight terms for /resources/glossary, in the reference's order. */
export type GlossaryTerm = {
  term: string;
  definition: string;
  /** Set on terms other pages link to: /resources/glossary#id. It is the phrase used there, as a slug. */
  id?: string;
};

export const glossary: GlossaryTerm[] = [
  {
    term: "Freight forwarder",
    definition:
      "A company that arranges the movement of goods for exporters and importers. It books space with airlines and shipping lines, handles the documents and customs, and arranges the road legs.",
  },
  {
    term: "FCL (full container load)",
    definition:
      "A sea shipment where one shipper has the whole container. Standard containers are 20 feet and 40 feet long.",
  },
  {
    term: "LCL (less than container load)",
    definition:
      "A sea shipment that shares a container with other shippers' goods. You pay for the space your cargo takes.",
  },
  {
    id: "break-bulk",
    term: "Break bulk",
    definition:
      "Cargo that is too large or too heavy for a container and is loaded on the vessel as separate pieces.",
  },
  {
    id: "inland-container-depots",
    term: "ICD (inland container depot)",
    definition:
      "A customs facility away from the port where containers are stuffed, destuffed, stored and cleared. It is often called a dry port.",
  },
  {
    id: "stuffing-and-destuffing",
    term: "Stuffing and destuffing",
    definition: "Loading goods into a container, and unloading them from it.",
  },
  {
    term: "Customs broker",
    definition: "A licensed agent who files import and export documents with customs for the shipper.",
  },
  {
    id: "hs-code",
    term: "HS code",
    definition:
      "The international code that classifies a product for customs. The duty on a product depends on it.",
  },
  {
    id: "ata-carnet",
    term: "ATA Carnet",
    definition:
      "A customs document for goods that leave a country for a short time and come back, such as film equipment, exhibits and samples. Duty is not paid at each border.",
  },
  {
    term: "Bill of lading",
    definition:
      "The document a shipping line issues for cargo carried by sea. It is the receipt for the goods and the title to them.",
  },
  {
    term: "Air waybill",
    definition: "The document an airline issues for cargo carried by air.",
  },
  {
    term: "ULD (unit load device)",
    definition: "The container or pallet that cargo is loaded into for a flight.",
  },
  {
    term: "Incoterms",
    definition:
      "Standard trade terms that say which costs and risks the seller covers and which the buyer covers.",
  },
  {
    term: "Door to door",
    definition:
      "One forwarder collects the goods from the sender and delivers them to the receiver, with freight and customs in between.",
  },
  {
    id: "consignee",
    term: "Consignee",
    definition: "The person or company the shipment is delivered to.",
  },
  {
    id: "hinterland",
    term: "Hinterland",
    definition: "The inland area served by a port or an airport.",
  },
];

/** Address of a term's entry: glossaryHref("break bulk"). Fails the build if there is no such entry. */
export function glossaryHref(phrase: string) {
  const id = phrase.toLowerCase().replaceAll(" ", "-");
  if (!glossary.some((g) => g.id === id)) throw new Error(`No glossary entry with id "${id}"`);
  return `/resources/glossary#${id}`;
}

/** Text without the [brackets] that mark glossary links (see GlossaryText), e.g. for a meta description. */
export function plainText(text: string) {
  return text.replace(/[[\]]/g, "");
}

/** Questions and answers. The homepage shows the first six; /resources/faq shows all. */
export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "What does FlyHigh Freight Services do?",
    answer:
      "FlyHigh is a freight forwarder in Mumbai. It moves export and import cargo by air and by sea, arranges customs, stores the goods, and carries them by road at both ends. It was formed in 2017.",
  },
  {
    question: "Where is the office?",
    answer:
      "Arjun House, Sahar Cargo, Andheri East, Mumbai 400099. It's next to Mumbai's international air cargo complex.",
  },
  {
    question: "Do you handle both imports and exports?",
    answer:
      "Yes, FlyHigh offers import and export freight forwarding, with customs clearance arranged at origin and at destination.",
  },
  {
    question: "How do I choose between air and sea?",
    answer:
      "Four things decide it: how urgent the shipment is, what the product is, where it has to be delivered, and the budget. Tell us those and we'll price both.",
  },
  {
    question: "Which container sizes do you offer?",
    answer:
      "Full containers of 20 foot and 40 foot, part loads that share a container (LCL), and break bulk or special equipment for cargo that does not fit a container.",
  },
  {
    question: "Can you collect cargo at night or on a holiday?",
    answer: "Yes, pickup runs round the clock, on our own fleet of closed-body trucks.",
  },
  {
    question: "Which countries do you ship to?",
    answer:
      "FlyHigh ships by air and sea to destinations around the world, and serves businesses in over 100 countries. Inland locations in Africa, the Gulf and Europe are a speciality.",
  },
  {
    question: "What is an ATA Carnet, and do you arrange one?",
    answer:
      "It is a customs document that lets goods such as film equipment or exhibition material leave a country and return without duty at each border. FlyHigh is on the FICCI panel for obtaining carnets for shipments out of India and clears carnet shipments for import and export.",
  },
  {
    question: "Do you have temperature-controlled storage?",
    answer:
      "Warehousing can be part of a clean room or temperature-controlled supply chain. Tell us what the product needs and for how long.",
  },
  {
    question: "How do I track my shipment?",
    answer:
      "FlyHigh provides tracking and documentation support through to delivery. Call or message the office with your reference and the team will tell you where the cargo is.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Send what the goods are, the weight and size, where they are and where they have to go, and the date. The quote form on this site puts that into a WhatsApp message or an email to the team.",
  },
];

/** The six shown on the homepage. */
export const homepageFaqs = faqs.slice(0, 6);

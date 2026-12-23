/** A place an arc on the globe runs to, from Mumbai. */
export type Place = { city: string; lat: number; lon: number };

/** Lanes clients have told us about. Used on the homepage (Where we ship) and /routes. */
export type Lane = {
  title: string;
  text: string;
  /** Its arcs on the globe. */
  places: Place[];
  /** A lane between two named places: its traveller is orange, and drives towards India for imports. */
  direct?: "import" | "export";
};

export const MUMBAI: Place = { city: "Mumbai", lat: 19.1, lon: 72.9 };

export const lanes: Lane[] = [
  {
    title: "China to India",
    text: "Imports of machinery, door to door. One was a polymer machine for a client in engineering.",
    places: [{ city: "Shanghai", lat: 31.2, lon: 121.5 }],
    direct: "import",
  },
  {
    title: "India to Ajman, UAE",
    text: "Regular export logistics for a client's Ajman office, with customs fees handled.",
    places: [{ city: "Ajman", lat: 25.4, lon: 55.4 }],
    direct: "export",
  },
  {
    title: "Africa, the Gulf and Europe",
    text: "Air and sea freight to inland locations in these regions is a speciality.",
    places: [
      { city: "Nairobi", lat: -1.3, lon: 36.8 },
      { city: "Lagos", lat: 6.5, lon: 3.4 },
      { city: "London", lat: 51.5, lon: -0.1 },
    ],
  },
];

/** The other arcs on the reference's globe ("over 100 countries"), not tied to a lane. */
export const otherPlaces: Place[] = [
  { city: "New York", lat: 40.7, lon: -74 },
  { city: "Sao Paulo", lat: -23.6, lon: -46.6 },
  { city: "Tokyo", lat: 35.7, lon: 139.7 },
  { city: "Singapore", lat: 1.35, lon: 103.8 },
  { city: "Sydney", lat: -33.9, lon: 151.2 },
];

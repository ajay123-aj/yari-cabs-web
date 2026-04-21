/** High-res Unsplash: sharp JPEG, wide crop for hero */
const q = "auto=format&fit=crop&w=2400&q=88";

export type HeroSlide = {
  id: string;
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  description: string;
  /** Short label for the progress row (e.g. "Fleet") */
  label: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
};

export const heroSlides: readonly HeroSlide[] = [
  {
    id: "fleet",
    eyebrow: "Premium fleet",
    title: "Clean cars.",
    titleAccent: "Calm rides.",
    description:
      "Sedans and SUVs deep-cleaned between trips, with bottled water, phone chargers, and drivers who know when to chat—and when not to.",
    label: "Fleet",
    image: `https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?${q}`,
    imageAlt: "White premium sedan on an open highway at dusk",
    objectPosition: "center 42%",
  },
  {
    id: "booking",
    eyebrow: "Simple booking",
    title: "One tap.",
    titleAccent: "Door to door.",
    description:
      "Book by app or call, see your fare up front, and get driver details before they arrive—no surge surprises, no guesswork.",
    label: "Book",
    image: `https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?${q}`,
    imageAlt: "Hand holding phone with ride-hailing map next to a parked car",
    objectPosition: "center 40%",
  },
  {
    id: "outstation",
    eyebrow: "Outstation",
    title: "Highways & hills.",
    titleAccent: "Comfort first.",
    description:
      "Intercity runs with rested drivers, scheduled breaks, and vehicles chosen for long-distance legroom—not just city hops.",
    label: "Distance",
    image: `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?${q}`,
    imageAlt: "Snow-capped peaks and a winding road through alpine scenery",
    objectPosition: "center 38%",
  },
  {
    id: "airport",
    eyebrow: "Airport runs",
    title: "Flight delayed?",
    titleAccent: "We adapt.",
    description:
      "Meet-and-greet at arrivals, luggage help, and live flight tracking so your car is ready when you are—even when the board is not.",
    label: "Airport",
    image: `https://images.unsplash.com/photo-1436491865332-7a61a109cc05?${q}`,
    imageAlt: "Airplane wing above sunlit clouds at cruising altitude",
    objectPosition: "center 55%",
  },
] as const;

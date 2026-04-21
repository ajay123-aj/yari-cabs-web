export const site = {
  name: "Yari",
  tagline: "The road belongs to you again.",
  taglineAccent: "Premium cars. Real humans. Zero guesswork.",
  description:
    "Self-drive and chauffeur-ready vehicles, airport transfers, and multi-day escapes—priced upfront, delivered with concierge care.",
  phone: "+1 (800) 555-0199",
  email: "hello@yari.com",
  url: "https://yari.example.com",
} as const;

export const navLinks = [
  { href: "#fleet", label: "Fleet", activeMatch: "fleet" },
  { href: "#destinations", label: "Tours", activeMatch: "destinations" },
  { href: "#offers", label: "Offers", activeMatch: "offers" },
  { href: "#support", label: "Support", activeMatch: "support" },
] as const;

export const heroTrustChips = [
  "No surge pricing",
  "Free cancellation · 24h",
  "Licensed & insured",
  "24/7 human support",
] as const;

const fq = "auto=format&fit=crop&w=1600&q=88";

export const fleet = [
  {
    id: "bmw-7",
    tag: "Luxury Sedan",
    name: "BMW 7 Series",
    price: 299,
    blurb: "Rear executive seating, perfect for airport–boardroom hops.",
    features: ["Automatic", "Hybrid", "5 Seats", "Massage seats"],
    image: `https://images.unsplash.com/photo-1555215695-3004980ad54e?${fq}`,
    featured: true,
  },
  {
    id: "mercedes-s",
    tag: "Executive",
    name: "Mercedes-Benz S-Class",
    price: 349,
    blurb: "Whisper-quiet cabin for clients who notice the details.",
    features: ["Automatic", "Petrol", "5 Seats", "Burmester audio"],
    image: `https://images.unsplash.com/photo-1617814076367-b759c7d7e738?${fq}`,
    featured: false,
  },
  {
    id: "range-rover",
    tag: "Luxury SUV",
    name: "Range Rover",
    price: 389,
    blurb: "Ground clearance and comfort for family escapes and golf runs.",
    features: ["Automatic", "Diesel", "7 Seats", "Terrain response"],
    image: `https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?${fq}`,
    featured: false,
  },
] as const;

export const valueProps = [
  {
    title: "Fare you can trust",
    body: "See your total before you confirm—taxes, tolls, and fuel policies spelled out in plain language.",
  },
  {
    title: "Vetted drivers & detailers",
    body: "Every chauffeur is background-checked; every self-drive car is inspected and cabin-sanitized between trips.",
  },
  {
    title: "Live trip visibility",
    body: "Share your ETA with guests or family. Real-time tracking on chauffeur rides, pickup reminders on rentals.",
  },
  {
    title: "Concierge that answers",
    body: "Route changes, extra stops, or a last-minute upgrade—text us and we solve it without the call-center maze.",
  },
] as const;

const tq = "auto=format&fit=crop&w=2000&q=88";

export const tours = [
  {
    id: "alpine",
    eyebrow: "5 days · 4 nights",
    title: "Swiss Alpine Grand Tour",
    subtitle: "Luxury chalets · Michelin dining · private transfers",
    priceLabel: "Starting at",
    price: "$2,450",
    cta: "View itinerary",
    image: `https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?${tq}`,
  },
  {
    id: "amalfi",
    eyebrow: "Coastal",
    title: "Amalfi Coastal Escape",
    subtitle: "Cliffside drives · sommelier-led tastings",
    priceLabel: "From",
    price: "$1,890",
    cta: "Explore tour",
    image: `https://images.unsplash.com/photo-1516483638261-f4dbaf036963?${tq}`,
  },
  {
    id: "desert",
    eyebrow: "3 days · 2 nights",
    title: "Desert Starlight Run",
    subtitle: "Convoy escort · astro guide · campfire chef",
    priceLabel: "From",
    price: "$1,240",
    cta: "Request dates",
    image: `https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?${tq}`,
  },
] as const;

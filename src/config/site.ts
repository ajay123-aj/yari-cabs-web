export const site = {
  name: "Yari",
  tagline: "The road belongs to you again.",
  taglineAccent: "Cars, bikes, buses & coaches. Real humans. Zero guesswork.",
  description:
    "Rent cars, premium bikes, tempo travellers, Volvo coaches, and more—self-drive or chauffeur, airport transfers and outstation—priced upfront with concierge care.",
  phone: "+1 (800) 555-0199",
  email: "hello@yari.com",
  url: "https://yari.example.com",
} as const;

/** Catalogue route & shared UI copy (cars, bikes, buses, Volvo coaches, mini buses, etc.) */
export const rentalsCatalog = {
  href: "/rentals" as const,
  navLabel: "Rentals",
  /** Hero and primary CTAs — covers cars, bikes, buses, coaches, etc. */
  ctaPrimary: "See available vehicles",
  /** Promo / offers strip */
  ctaOffers: "See available vehicles",
  /** Homepage fleet → full catalogue */
  ctaViewAll: "See available vehicles",
  /** Rentals page H1, meta title, breadcrumb */
  pageTitle: "Rentals",
  breadcrumb: "Rentals",
} as const;

export const navLinks = [
  { href: rentalsCatalog.href, label: rentalsCatalog.navLabel, activeMatch: "fleet" },
  { href: "/#destinations", label: "Tours", activeMatch: "destinations" },
  { href: "/#offers", label: "Offers", activeMatch: "offers" },
  { href: "/#support", label: "Support", activeMatch: "support" },
] as const;

export const heroTrustChips = [
  "No surge pricing",
  "Free cancellation · 24h",
  "Licensed & insured",
  "24/7 human support",
] as const;

const fq = "auto=format&fit=crop&w=1600&q=88";

/** Self-drive / chauffeur indicative day rate in INR */
export type FleetCategory = "sedan" | "suv" | "luxury" | "executive" | "mpv" | "bike" | "minibus" | "coach";

export type FleetFilterId = "all" | FleetCategory;

export const fleetFilterOptions: readonly { id: FleetFilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bike", label: "Bike" },
  { id: "sedan", label: "Sedan" },
  { id: "suv", label: "SUV" },
  { id: "mpv", label: "MPV" },
  { id: "minibus", label: "Tempo / Traveller" },
  { id: "coach", label: "Bus / Volvo" },
  { id: "executive", label: "Executive" },
  { id: "luxury", label: "Luxury" },
] as const;

export type FleetVehicle = {
  id: string;
  tag: string;
  name: string;
  price: number;
  category: FleetCategory;
  blurb: string;
  features: readonly string[];
  image: string;
  featured?: boolean;
};

export const fleet: readonly FleetVehicle[] = [
  {
    id: "bmw-7",
    tag: "Luxury Sedan",
    name: "BMW 7 Series",
    price: 24_999,
    category: "luxury",
    blurb: "Rear executive seating, perfect for airport–boardroom hops.",
    features: ["Automatic", "Hybrid", "5 Seats", "Massage seats"],
    image: `https://images.unsplash.com/photo-1555215695-3004980ad54e?${fq}`,
    featured: true,
  },
  {
    id: "mercedes-s",
    tag: "Executive",
    name: "Mercedes-Benz S-Class",
    price: 26_499,
    category: "luxury",
    blurb: "Whisper-quiet cabin for clients who notice the details.",
    features: ["Automatic", "Petrol", "5 Seats", "Burmester audio"],
    image: `https://images.unsplash.com/photo-1617814076367-b759c7d7e738?${fq}`,
    featured: false,
  },
  {
    id: "range-rover",
    tag: "Luxury SUV",
    name: "Range Rover",
    price: 32_999,
    category: "suv",
    blurb: "Ground clearance and comfort for family escapes and outstation runs.",
    features: ["Automatic", "Diesel", "7 Seats", "Terrain response"],
    image: `https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?${fq}`,
    featured: false,
  },
  {
    id: "toyota-innova-crysta",
    tag: "MPV",
    name: "Toyota Innova Crysta",
    price: 6499,
    category: "mpv",
    blurb: "India’s default comfort MPV—spacious third row and plush ride for groups.",
    features: ["Automatic", "Diesel", "7 Seats", "Captain seats"],
    image: `https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?${fq}`,
    featured: false,
  },
  {
    id: "honda-city",
    tag: "Sedan",
    name: "Honda City",
    price: 3999,
    category: "sedan",
    blurb: "Fuel-efficient city runner with a refined cabin for daily commutes.",
    features: ["CVT", "Petrol", "5 Seats", "Sunroof"],
    image: `https://images.unsplash.com/photo-1489824904134-891ab64532f1?${fq}`,
    featured: false,
  },
  {
    id: "hyundai-creta",
    tag: "Compact SUV",
    name: "Hyundai Creta",
    price: 4999,
    category: "suv",
    blurb: "High seating position, easy parking, and a long feature list for the price.",
    features: ["Automatic", "Petrol", "5 Seats", "Ventilated seats"],
    image: `https://images.unsplash.com/photo-1606611013016-969c19ba27bb?${fq}`,
    featured: false,
  },
  {
    id: "audi-a6",
    tag: "Executive",
    name: "Audi A6",
    price: 18_999,
    category: "executive",
    blurb: "Sharp design and Quattro confidence for client dinners and highway miles.",
    features: ["Automatic", "Petrol", "5 Seats", "Matrix LED"],
    image: `https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?${fq}`,
    featured: false,
  },
  {
    id: "mercedes-e",
    tag: "Executive",
    name: "Mercedes-Benz E-Class",
    price: 22_499,
    category: "executive",
    blurb: "The business-class sweet spot—serene ride, understated presence.",
    features: ["Automatic", "Diesel", "5 Seats", "Air suspension"],
    image: `https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?${fq}`,
    featured: false,
  },
  {
    id: "volvo-xc90",
    tag: "Luxury SUV",
    name: "Volvo XC90",
    price: 28_999,
    category: "suv",
    blurb: "Scandinavian minimalism with serious safety tech for family road trips.",
    features: ["Automatic", "Hybrid", "7 Seats", "Bowers & Wilkins"],
    image: `https://images.unsplash.com/photo-1502877338535-766e1452684a?${fq}`,
    featured: false,
  },
  {
    id: "kia-carnival",
    tag: "MPV",
    name: "Kia Carnival",
    price: 9999,
    category: "mpv",
    blurb: "Limousine-like sliding doors and lounge seating for events and airports.",
    features: ["Automatic", "Diesel", "7 Seats", "Dual sunroof"],
    image: `https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?${fq}`,
    featured: false,
  },
  {
    id: "bmw-x5",
    tag: "Luxury SUV",
    name: "BMW X5",
    price: 25_999,
    category: "suv",
    blurb: "Sporty dynamics with SUV practicality—great for long drives and bad roads.",
    features: ["Automatic", "Petrol", "5 Seats", "Panoramic roof"],
    image: `https://images.unsplash.com/photo-1556189250-72ba954cfc2b?${fq}`,
    featured: false,
  },
  {
    id: "toyota-camry-hybrid",
    tag: "Hybrid Sedan",
    name: "Toyota Camry Hybrid",
    price: 12_999,
    category: "sedan",
    blurb: "Whisper-quiet hybrid refinement with limousine rear space.",
    features: ["CVT", "Hybrid", "5 Seats", "ADAS"],
    image: `https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?${fq}`,
    featured: false,
  },
  {
    id: "lexus-es",
    tag: "Executive",
    name: "Lexus ES",
    price: 16_499,
    category: "executive",
    blurb: "Buttery ride quality and reliability for repeat corporate travellers.",
    features: ["Automatic", "Hybrid", "5 Seats", "Mark Levinson"],
    image: `https://images.unsplash.com/photo-1580273916550-e323be2ae537?${fq}`,
    featured: false,
  },
  {
    id: "mahindra-thar",
    tag: "4x4 SUV",
    name: "Mahindra Thar",
    price: 5499,
    category: "suv",
    blurb: "Open-air fun and go-anywhere attitude for weekend getaways.",
    features: ["Manual", "Diesel", "4 Seats", "4WD low range"],
    image: `https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?${fq}`,
    featured: false,
  },
  {
    id: "skoda-superb",
    tag: "Executive Sedan",
    name: "Skoda Superb",
    price: 13_499,
    category: "executive",
    blurb: "Limousine rear legroom and a cavernous boot for airport runs and weddings.",
    features: ["DSG", "Petrol", "5 Seats", "Ventilated seats"],
    image: `https://images.unsplash.com/photo-1590362891991-f776e747a588?${fq}`,
    featured: false,
  },
  {
    id: "tata-harrier",
    tag: "SUV",
    name: "Tata Harrier",
    price: 5799,
    category: "suv",
    blurb: "Bold stance, diesel torque, and a commanding view for city and highway.",
    features: ["Automatic", "Diesel", "5 Seats", "Panoramic roof"],
    image: `https://images.unsplash.com/photo-1583121274602-3e2820c69888?${fq}`,
    featured: false,
  },
  {
    id: "mercedes-v-class",
    tag: "Luxury MPV",
    name: "Mercedes-Benz V-Class",
    price: 19_999,
    category: "mpv",
    blurb: "Boardroom on wheels—captain chairs, privacy glass, perfect for delegations.",
    features: ["Automatic", "Diesel", "7 Seats", "Ambient lighting"],
    image: `https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?${fq}`,
    featured: false,
  },
  {
    id: "maruti-dzire",
    tag: "Compact Sedan",
    name: "Maruti Suzuki Dzire",
    price: 2899,
    category: "sedan",
    blurb: "India’s favourite compact sedan—easy to park, gentle on fuel, everywhere service.",
    features: ["AMT", "Petrol", "5 Seats", "CNG optional"],
    image: `https://images.unsplash.com/photo-1552519507-da3b142c6e3d?${fq}`,
    featured: false,
  },
  {
    id: "mg-gloster",
    tag: "Full-size SUV",
    name: "MG Gloster",
    price: 11_999,
    category: "suv",
    blurb: "Three rows of space, ADAS, and highway stability for large families.",
    features: ["Automatic", "Diesel", "7 Seats", "Level-1 ADAS"],
    image: `https://images.unsplash.com/photo-1609521263047-f8f205293f24?${fq}`,
    featured: false,
  },
  {
    id: "porsche-macan",
    tag: "Performance SUV",
    name: "Porsche Macan",
    price: 34_999,
    category: "luxury",
    blurb: "Sports-car DNA in an SUV body—ideal when you want arrival with attitude.",
    features: ["PDK", "Petrol", "5 Seats", "Sport Chrono"],
    image: `https://images.unsplash.com/photo-1503376780353-7e6692767b70?${fq}`,
    featured: false,
  },
  {
    id: "rolls-cullinan",
    tag: "Ultra Luxury SUV",
    name: "Rolls-Royce Cullinan",
    price: 1_49_999,
    category: "luxury",
    blurb: "The last word in presence—chauffeur-first comfort for the most important days.",
    features: ["Automatic", "Petrol", "5 Seats", "Bespoke interior"],
    image: `https://images.unsplash.com/photo-1560958089-b8a1929cea89?${fq}`,
    featured: false,
  },
  {
    id: "royal-enfield-meteor",
    tag: "Premium bike",
    name: "Royal Enfield Meteor 650",
    price: 899,
    category: "bike",
    blurb: "Self-ride weekend runs and city hops—helmets, locks, and touring add-ons on request.",
    features: ["650cc", "ABS", "LED lighting", "Tripper nav"],
    image: `https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?${fq}`,
    featured: false,
  },
  {
    id: "tempo-traveller-17",
    tag: "Tempo Traveller",
    name: "Force Traveller 17-Seater",
    price: 8499,
    category: "minibus",
    blurb: "Outstation groups, airport batches, and wedding parties—one quote, one driver slot.",
    features: ["AC", "Diesel", "17 Seats", "Push-back seats"],
    image: `https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?${fq}`,
    featured: false,
  },
  {
    id: "volvo-b9r-45",
    tag: "Volvo coach",
    name: "Volvo B9R 45-Seater",
    price: 42_999,
    category: "coach",
    blurb: "Interstate charters, corporate shuttles, and pilgrim runs—reclining seats, luggage bay, rested crew.",
    features: ["AC", "Diesel", "45 Seats", "Entertainment"],
    image: `https://images.unsplash.com/photo-1570125909232-eb263c188f7e?${fq}`,
    featured: false,
  },
  {
    id: "toyota-fortuner",
    tag: "Premium SUV",
    name: "Toyota Fortuner",
    price: 8999,
    category: "suv",
    blurb: "Diesel 4x4 presence guests recognize for weddings, outstation, and VIP airport runs.",
    features: ["Automatic", "Diesel", "7 Seats", "4WD"],
    image: `https://images.unsplash.com/photo-1629897044467-7bdbab564ea5?${fq}`,
    featured: false,
  },
  {
    id: "tata-nexon",
    tag: "Compact SUV",
    name: "Tata Nexon",
    price: 4299,
    category: "suv",
    blurb: "Five-star safety, a high seating position, and a footprint people ask for by name in the city.",
    features: ["AMT", "Petrol", "5 Seats", "Sunroof"],
    image: `https://images.unsplash.com/photo-1568605117036-5fe5e7bab566?${fq}`,
    featured: false,
  },
];

/** Named models teased on the homepage fleet heading (all exist in `fleet`). */
export const fleetHomeSpotlightNames = [
  "Toyota Fortuner",
  "Tata Nexon",
  "Toyota Innova Crysta",
  "Mercedes-Benz V-Class",
  "Volvo B9R 45-Seater",
  "Royal Enfield Meteor 650",
] as const;

export const valueProps = [
  {
    title: "Fare you can trust",
    body: "See your total before you confirm—taxes, tolls, and fuel policies spelled out in plain language.",
  },
  {
    title: "Vetted drivers & detailers",
    body: "Every chauffeur is background-checked; every self-drive vehicle—car, bike, or bus—is inspected and cabin-sanitized between trips.",
  },
  {
    title: "Live trip visibility",
    body: "Share your ETA with guests or family. Live tracking on chauffeur trips, coach runs, and self-drive rentals.",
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

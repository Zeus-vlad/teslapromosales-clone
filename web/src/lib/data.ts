export type ColorOption = { name: string; price: number; swatch: string };
export type WheelOption = { name: string; price: number; rangeDelta?: number };
export type InteriorOption = { name: string; price: number };
export type Vehicle = {
  slug: string;
  name: string;
  short: string;
  category: "Sedan" | "Suv" | "Truck";
  categoryLabel: string;
  tagline: string;
  price: number;
  range: number;
  zeroToSixty: string;
  topSpeed: string;
  seating: string;
  drive: string;
  charging: string;
  hp?: string;
  image: string;
  colors: ColorOption[];
  interiors: InteriorOption[];
  wheels: WheelOption[];
  features: string[];
};

const W = (n: string, p: number, rd?: number): WheelOption => ({ name: n, price: p, rangeDelta: rd });

/** basePath-aware asset URL (the static export lives at /teslapromosales-clone) */
export const BP = process.env.NEXT_PUBLIC_EXPORT === "true" ? "/teslapromosales-clone" : "";
export const asset = (p: string) => `${BP}${p}`;

/**
 * Resolve a vehicle by display name OR slug.
 * INVENTORY.vehicle stores display names ("Model 3") while VEHICLES.slug
 * stores slugs ("model-3") — this bridges both.
 */
export function vehicleByRef(ref: string): Vehicle | undefined {
  if (!ref) return undefined;
  const lower = ref.toLowerCase();
  return VEHICLES.find((v) => v.slug === lower || v.name.toLowerCase() === lower);
}

export const VEHICLES: Vehicle[] = [
  {
    slug: "model-3", name: "Model 3", short: "Model 3", category: "Sedan", categoryLabel: "Sport Sedan",
    tagline: "The benchmark electric sedan. Minimalist interior, blistering acceleration and a range that erases range anxiety.",
    price: 35000, range: 321, zeroToSixty: "5.8 sec 0-60mph", topSpeed: "125 mph",
    seating: "5 adults", drive: "Rear-Wheel Drive", charging: "255 kW Max",
    image: "/images/model-3/1786456649097-83nmlc.jpeg",
    colors: [
      { name: "Pearl White Multi-Coat", price: 1000, swatch: "#f2f3f2" },
      { name: "Diamond black", price: 1500, swatch: "#17181a" },
      { name: "Ultra Red", price: 2000, swatch: "#a40f1f" },
    ],
    interiors: [{ name: "All Black", price: 0 }],
    wheels: [W('19" Nova wheels', 1500, -18), W('18" Aero wheels', 0, 0)],
    features: ["Glass Roof Sunshades", "Projection Lights", "All Weather Interior Liners", "Center Console Trays"],
  },
  {
    slug: "model-y", name: "Model Y", short: "Model Y", category: "Suv", categoryLabel: "The Midsize SUV",
    tagline: "The versatile electric SUV. Seven-seat capability, cavernous storage and the same relentless performance.",
    price: 45000, range: 344, zeroToSixty: "5.4 s 0-60", topSpeed: "125 mph",
    seating: "5 adults", drive: "Dual Motor All-Wheel Drive", charging: "250 kW Max",
    image: "/images/model-y/1786460456052-fwidzj.jpeg",
    colors: [
      { name: "Solid Black", price: 0, swatch: "#17181a" },
      { name: "Pearl White", price: 1000, swatch: "#f2f3f2" },
      { name: "Nardo Gray", price: 1000, swatch: "#c6c8ca" },
      { name: "Deep Blue Metallic", price: 1500, swatch: "#1e3a5f" },
      { name: "Ultra Red", price: 2000, swatch: "#a40f1f" },
    ],
    interiors: [
      { name: "All Black", price: 0 },
      { name: "Cream Premium", price: 1000 },
    ],
    wheels: [W('19" Gemini wheels', 0, 0), W('20" Induction wheels', 1500, -12), W('21" Überturbine wheels', 2500, -20)],
    features: ["Panoramic Glass Roof", "Power Fold-Flat Seats", "15&quot; Touchscreen", "HEPA Air Filters"],
  },
  {
    slug: "model-yl", name: "Model Y L Premium", short: "Model Y L", category: "Suv", categoryLabel: "Long Wheelbase Midsize SUV",
    tagline: "Plaid. Unmatched. Tri-motor all-wheel drive with the quickest acceleration of any production car.",
    price: 59899, range: 325, zeroToSixty: "4.4 s 0-60", topSpeed: "125 mph",
    seating: "5 adults", drive: "Dual Motor All-Wheel Drive", charging: "250 KW Max", hp: "1,020 hp tri-motor",
    image: "/images/model-yl/1786546727924-akh3sw.jpeg",
    colors: [
      { name: "Solid Black", price: 0, swatch: "#17181a" },
      { name: "Pearl White", price: 1000, swatch: "#f2f3f2" },
      { name: "Midnight Silver", price: 1000, swatch: "#5c6370" },
      { name: "Deep Blue", price: 1500, swatch: "#1e3a5f" },
      { name: "Ultra Red", price: 2000, swatch: "#a40f1f" },
    ],
    interiors: [
      { name: "All Black", price: 0 },
      { name: "Cream Premium", price: 1000 },
    ],
    wheels: [W('19" Machina 2.0 Wheels', 0), W('20" Uberhelix Wheels', 1000)],
    features: ["1,020 hp tri-motor", "Adaptive air suspension", "22-speaker studio audio", "Yoke steering wheel"],
  },
  {
    slug: "cybertruck", name: "Cybertruck", short: "Cybertruck", category: "Truck", categoryLabel: "Utility Truck",
    tagline: "Ultra-hard stainless exoskeleton, adaptive air suspension and 11,000 lb of towing capability.",
    price: 68900, range: 325, zeroToSixty: "2.6 s 0-60", topSpeed: "130 mph",
    seating: "5 adults", drive: "Tri Motor All-Wheel Drive", charging: "250 kW Max", hp: "845 hp",
    image: "/images/cybertruck/1786461624407-ppma3k.jpeg",
    colors: [{ name: "Stainless", price: 0, swatch: "#b8bcc0" }],
    interiors: [
      { name: "All Black", price: 0 },
      { name: "White Premium", price: 1500 },
    ],
    wheels: [W('20" Atom wheels', 0, 0), W('22" Acceleron wheels', 2000, -15)],
    features: ["Stainless-steel exoskeleton", "Adaptive air suspension", "11,000 lb towing", "Vault powertrain"],
  },
];

export const ACCESSORIES = [
  { name: "Full Self-Driving Capability", price: 12000, desc: "Autopilot AI, autopark, summon." },
  { name: "Premium Audio Package", price: 2200, desc: "17-speaker immersive audio." },
  { name: "Tow Hitch", price: 1200, desc: "Rated up to 3,500 lbs." },
  { name: "All-Weather Interior Kit", price: 350, desc: "Premium mats front + rear." },
  { name: "Home Wall Connector", price: 550, desc: "Level 2, up to 44 miles/hr." },
  { name: "Paint Protection Film", price: 4800, desc: "Full-body clear wrap, 10yr warranty." },
];

export type Unit = { sku: string; vehicle: string; color: string; availability: "In stock" | "3 days" | "7 days"; price: number };

export const INVENTORY: Unit[] = [
  { sku: "TDE-1000", vehicle: "Model 3", color: "Pearl White Multi-Coat", availability: "In stock", price: 35000 },
  { sku: "TDE-1001", vehicle: "Model 3", color: "Diamond black", availability: "3 days", price: 35000 },
  { sku: "TDE-1002", vehicle: "Model 3", color: "Ultra Red", availability: "7 days", price: 35000 },
  { sku: "TDE-1003", vehicle: "Model Y", color: "Solid Black", availability: "In stock", price: 45000 },
  { sku: "TDE-1004", vehicle: "Model Y", color: "Pearl White", availability: "3 days", price: 45000 },
  { sku: "TDE-1005", vehicle: "Model Y", color: "Quicksilver", availability: "7 days", price: 45000 },
  { sku: "TDE-1006", vehicle: "Model Y L Premium", color: "Solid Black", availability: "In stock", price: 59899 },
  { sku: "TDE-1007", vehicle: "Model Y L Premium", color: "Pearl White", availability: "3 days", price: 59899 },
  { sku: "TDE-1008", vehicle: "Model Y L Premium", color: "Midnight Silver", availability: "7 days", price: 59899 },
  { sku: "TDE-1009", vehicle: "Cybertruck", color: "Stainless", availability: "In stock", price: 68900 },
];

export const TESTIMONIALS = [
  { quote: "The delivery experience was unmatched. Tesla Drive Elevate treated me like royalty from reservation to keys.", name: "Marcus Chen", role: "Model S Owner" },
  { quote: "Buying an EV felt intimidating until I met their team. Now I'll never own another car brand.", name: "Sofia Alvarez", role: "Model Y Owner" },
  { quote: "Best-in-class showroom. The configurator preview sold me the moment I walked in.", name: "James Whitfield", role: "Cybertruck Reservation" },
];

export const WHY = [
  { title: "Longest EV Range", desc: "Up to 405 miles on a single charge — go further than any competitor." },
  { title: "Supercharger Network", desc: "50,000+ Superchargers worldwide. Add 200 miles in 15 minutes." },
  { title: "Autopilot AI", desc: "Advanced driver assistance powered by full self-driving hardware." },
  { title: "Safety First", desc: "Five-star ratings in every category. Rigid body, low center of gravity." },
  { title: "Ludicrous Performance", desc: "Instant torque. 0-60 in as little as 2.6 seconds." },
  { title: "Zero Emissions", desc: "No tailpipes. No gas stations. Just the open road and the grid." },
];

export const FAQS = [
  { q: "How long does delivery take?", a: "In-stock vehicles ship in 3–7 days. Custom builds average 4–6 weeks." },
  { q: "Is the reservation refundable?", a: "Yes — your $250 deposit is fully refundable until you accept delivery." },
  { q: "Do you finance?", a: "We partner with 12 lenders to find you the best rate, plus leasing and lifetime residual options." },
  { q: "What warranty is included?", a: "Every vehicle carries the factory warranty. Extended plans and mobile service are available." },
];

export const SUPPORT_TOPICS = [
  { title: "Delivery", desc: "Track and schedule your white-glove delivery." },
  { title: "Service", desc: "Mobile service, warranty and mainstream repairs." },
  { title: "Financing", desc: "Leasing, loans and lifetime residual guidance." },
  { title: "Warranty", desc: "Coverage details and extended plans." },
  { title: "Email Concierge", desc: "Reply to your confirmation email — our reservation team responds within 24 hours." },
  { title: "Roadside", desc: "Complimentary roadside for 4 years." },
];

export const STATS = [
  { value: "12k+", label: "Happy Owners" },
  { value: "48h", label: "Avg. Delivery" },
  { value: "4.98", label: "Owner Rating" },
  { value: "24/7", label: "Concierge" },
];

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "/inventory", label: "Inventory" },
  { href: "/invest", label: "Invest" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/reserve", label: "Reserve" },
  { href: "/compare", label: "Compare" },
  { href: "/track/lookup", label: "Track Order" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/support", label: "Support" },
];

export const TRACK_STAGES = ["Reserved", "In Production", "Quality Control", "In Transit", "Out for Delivery", "Delivered"];

export const vehicle = (slug: string) => VEHICLES.find((v) => v.slug === slug);

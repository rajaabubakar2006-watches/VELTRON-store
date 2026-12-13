export type Product = {
  slug: string;
  brand: string;
  name: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  video: string;
  specs: string[];
};

const watch = (n: number) => `/images/customer-watches/watch-${String(n).padStart(2, "0")}`;

// Prices are the requested VELTRON retail prices in PKR.
// Product names and specs describe visible features only; unverified technical claims are avoided.
export const products: Product[] = [
  { slug: "edit-01", brand: "VELTRON EDIT", name: "Gold-Tone Classic Round", category: "Dress", price: 80000,
    description: "A warm gold-tone round watch with a light dial and a brown strap. Its traditional markers and understated profile give it a composed, formal character.",
    images: [1,2,3,4].map(i => `${watch(1)}/view-0${i}.jpg`), video: "/videos/watch-01.mp4",
    specs: ["Round gold-tone case appearance", "Light dial with traditional markers", "Brown strap visible in supplied footage", "Movement, case material and water resistance not verified"] },
  { slug: "edit-02", brand: "VELTRON EDIT", name: "Blue Dial Steel Bracelet", category: "Everyday", price: 25000,
    description: "A deep blue dial paired with a metal bracelet creates a versatile everyday look. Polished links and a clear dial layout give it a neat, contemporary presence.",
    images: [1,2,3,4].map(i => `${watch(2)}/view-0${i}.jpg`), video: "/videos/watch-02.mp4",
    specs: ["Blue dial visible in supplied footage", "Metal bracelet visible", "Round case profile", "Exact reference and technical specifications not verified"] },
  { slug: "edit-03", brand: "VELTRON EDIT", name: "Gold Rectangular Minimal", category: "Dress", price: 28000,
    description: "A gold-tone rectangular watch with a clean light dial and dark strap. Its slim-looking proportions and minimal face create a refined formal style.",
    images: [1,2,3,4].map(i => `${watch(3)}/view-0${i}.jpg`), video: "/videos/watch-03.mp4",
    specs: ["Rectangular gold-tone case appearance", "Minimal light dial", "Dark strap visible", "Movement and case dimensions not verified"] },
  { slug: "edit-04", brand: "VELTRON EDIT", name: "Black Dial Bracelet", category: "Classic", price: 22000,
    description: "A dark-faced watch with a metal bracelet and a distinctive, high-contrast look. Its clean lines make it an easy statement piece for everyday styling.",
    images: [1,2,3,4].map(i => `${watch(4)}/view-0${i}.jpg`), video: "/videos/watch-04.mp4",
    specs: ["Dark dial appearance", "Metal bracelet visible", "Rectangular case appearance", "Exact model and movement not verified"] },
  { slug: "edit-05", brand: "VELTRON EDIT", name: "Gold-Tone Bracelet Classic", category: "Classic", price: 27000,
    description: "A gold-tone watch with a coordinated bracelet and classic dial layout. The warm finish gives it a vintage-inspired appearance.",
    images: [1,2,3,4].map(i => `${watch(5)}/view-0${i}.jpg`), video: "/videos/watch-05.mp4",
    specs: ["Gold-tone dial and bracelet appearance", "Classic marker layout", "Metal bracelet visible", "Material, movement and water resistance not verified"] },
  { slug: "edit-06", brand: "VELTRON EDIT", name: "Textured Blue Dial", category: "Everyday", price: 24000,
    description: "A blue-toned dial with a textured appearance, set against a polished metal bracelet. A subtle way to add colour while keeping a classic silhouette.",
    images: [1,2,3,4].map(i => `${watch(6)}/view-0${i}.jpg`), video: "/videos/watch-06.mp4",
    specs: ["Blue-toned textured dial visible", "Metal bracelet with polished links", "Round case profile", "Exact reference and specifications not verified"] },
  { slug: "edit-07", brand: "VELTRON EDIT", name: "Dark Bezel Sport", category: "Sport", price: 29000,
    description: "A round sports-style watch with a dark bezel and metal bracelet. Contrasting dial details give the piece a confident, active character.",
    images: [1,2,3,4].map(i => `${watch(7)}/view-0${i}.jpg`), video: "/videos/watch-07.mp4",
    specs: ["Round case with dark bezel appearance", "Metal bracelet visible", "Sport-inspired dial layout", "Exact model, movement and water resistance not verified"] },
  { slug: "edit-08", brand: "VELTRON EDIT", name: "Minimal Light Dial", category: "Everyday", price: 23000,
    description: "A light-coloured dial with understated detailing and a clean profile. Its uncluttered appearance makes it a versatile everyday choice.",
    images: [1,2,3,4].map(i => `${watch(8)}/view-0${i}.jpg`), video: "/videos/watch-08.mp4",
    specs: ["Light-coloured dial visible", "Minimal face layout", "Compact case appearance", "Strap and technical details not verified"] },
  { slug: "edit-09", brand: "VELTRON EDIT", name: "Dark Dial Steel Sports", category: "Sport", price: 26000,
    description: "A dark dial paired with a metal bracelet creates a balanced sports-watch look. Its classic proportions work well with casual and smart-casual outfits.",
    images: [1,2,3,4].map(i => `${watch(9)}/view-0${i}.jpg`), video: "/videos/watch-09.mp4",
    specs: ["Dark dial and round case appearance", "Metal bracelet visible", "Classic sports-watch styling", "Exact reference and movement not verified"] },
  { slug: "edit-10", brand: "VELTRON EDIT", name: "Rectangular Dress Classic", category: "Dress", price: 65000,
    description: "A refined rectangular dress watch with a light dial and dark strap. Traditional proportions and an uncluttered face create a timeless formal look.",
    images: [1,2,3,4].map(i => `${watch(10)}/view-0${i}.jpg`), video: "/videos/watch-10.mp4",
    specs: ["Rectangular case appearance", "Light dial with traditional markers", "Dark strap visible", "Movement, material and dimensions not verified"] },
  { slug: "edit-11", brand: "VELTRON EDIT", name: "Vintage Gold-Tone Dress", category: "Vintage", price: 25000,
    description: "A vintage-inspired gold-tone watch with a warm light dial and classic detailing. Its traditional styling brings a subtle old-school character to a dressed-up look.",
    images: [1,2,3,4].map(i => `${watch(11)}/view-0${i}.jpg`), video: "/videos/watch-11.mp4",
    specs: ["Gold-tone case appearance", "Champagne/light dial", "Metal bracelet visible in supplied footage", "Brand reference and technical specifications not independently verified"] },
  { slug: "edit-12", brand: "VELTRON EDIT", name: "Dark Dial Leather Classic", category: "Classic", price: 28000,
    description: "A dark-dial classic with a warm leather-look strap. The contrast between the dial and strap gives it a versatile, understated finish.",
    images: [1,2,3,4].map(i => `${watch(12)}/view-0${i}.jpg`), video: "/videos/watch-12.mp4",
    specs: ["Dark dial visible in supplied footage", "Brown leather-look strap visible", "Classic round-watch styling", "Exact brand, reference and movement not independently verified"] },
];

export const money = (n: number) => new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(n);

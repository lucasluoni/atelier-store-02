// Placeholder catalogue for the homepage until products come from the database.
// Photos: Unsplash (https://unsplash.com/license).

import { unsplash } from "./images";

export type SampleImage = {
  src: string;
  alt: string;
  /** CSS object-position, to keep the subject in frame when cropped. */
  position?: string;
};

export type Product = {
  id: string;
  name: string;
  href: string;
  price: number;
  badge?: string;
  image: SampleImage;
};

export type Category = {
  name: string;
  href: string;
  image: SampleImage;
};

export type Campaign = {
  title: string;
  description?: string;
  cta: string;
  href: string;
  image: SampleImage;
};

export const hero: Campaign = {
  title: "The Winter Edit",
  description:
    "Soft volumes, sculpted tailoring and objects made to last — the new season, in our atelier now.",
  cta: "Discover the collection",
  href: "/collections/winter",
  image: {
    src: unsplash("1581044777550-4cfa60707c03"),
    alt: "Model in a pink ruffled blouse holding sunglasses in a golden field",
    position: "center 30%",
  },
};

export const categories: Category[] = [
  {
    name: "Handbags",
    href: "/women/handbags",
    image: {
      src: unsplash("1605733513597-a8f8341084e6"),
      alt: "Grey leather satchel with two buckles",
    },
  },
  {
    name: "Shoes",
    href: "/women/shoes",
    image: {
      src: unsplash("1608256246200-53e635b5b65f"),
      alt: "Pair of brown leather lace-up boots",
    },
  },
  {
    name: "Ready-to-Wear",
    href: "/women/ready-to-wear",
    image: {
      src: unsplash("1434389677669-e08b4cac3105"),
      alt: "Cream knit poncho on a wooden hanger",
    },
  },
  {
    name: "Jewelry",
    href: "/jewelry",
    image: {
      src: unsplash("1515562141207-7a88fb7ce338"),
      alt: "Pearl necklace resting in an open box",
    },
  },
];

export const campaigns: Campaign[] = [
  {
    title: "Evening, Reimagined",
    description: "Fluid silhouettes in saturated color.",
    cta: "Shop women",
    href: "/women",
    image: {
      src: unsplash("1595777457583-95e059d581b8"),
      alt: "Model in a flowing red gown on a stone terrace",
      position: "center 25%",
    },
  },
  {
    title: "The Modern Suit",
    description: "Sharp tailoring, softened for every day.",
    cta: "Shop men",
    href: "/men",
    image: {
      src: unsplash("1617137968427-85924c800a22"),
      alt: "Man in a navy suit walking past a glass facade",
      position: "center 15%",
    },
  },
];

export const featureTile: Campaign = {
  title: "Knitwear Stories",
  cta: "Explore knitwear",
  href: "/collections/knitwear",
  image: {
    src: unsplash("1558769132-cb1aea458c5e"),
    alt: "Neutral knitwear on a rail beside dried pampas grass",
  },
};

export const products: Product[] = [
  {
    id: "p-01",
    name: "Top-handle bag in polished leather",
    href: "/products/top-handle-bag",
    price: 2450,
    badge: "Personalize with initials",
    image: {
      src: unsplash("1584917865442-de89df76afd3"),
      alt: "Red leather top-handle bag",
    },
  },
  {
    id: "p-02",
    name: "Chevron shoulder bag",
    href: "/products/chevron-shoulder-bag",
    price: 1890,
    image: {
      src: unsplash("1566150905458-1bf1fc113f0d"),
      alt: "Pink shoulder bag with chevron detail and chain strap",
    },
  },
  {
    id: "p-03",
    name: "Woven basket bag",
    href: "/products/woven-basket-bag",
    price: 1350,
    badge: "New",
    image: {
      src: unsplash("1590874103328-eac38a683ce7"),
      alt: "Orange woven basket bag with leather flap",
    },
  },
  {
    id: "p-04",
    name: "Floral print pump",
    href: "/products/floral-print-pump",
    price: 890,
    image: {
      src: unsplash("1543163521-1bf539c55dd2"),
      alt: "Blue floral stiletto pumps on a white plinth",
    },
  },
  {
    id: "p-05",
    name: "Suede brogue",
    href: "/products/suede-brogue",
    price: 760,
    image: {
      src: unsplash("1560343090-f0409e92791a"),
      alt: "Teal suede brogue on a pink pedestal",
    },
  },
  {
    id: "p-06",
    name: "Leather biker jacket",
    href: "/products/leather-biker-jacket",
    price: 4200,
    badge: "Runway",
    image: {
      src: unsplash("1551028719-00167b16eac5"),
      alt: "Black leather biker jacket on a hanger",
    },
  },
  {
    id: "p-07",
    name: "Technical silk bomber",
    href: "/products/silk-bomber",
    price: 2100,
    image: {
      src: unsplash("1591047139829-d91aecb6caea"),
      alt: "Copper bomber jacket held up on a hanger",
    },
  },
  {
    id: "p-08",
    name: "Crystal drop earrings",
    href: "/products/crystal-drop-earrings",
    price: 640,
    image: {
      src: unsplash("1535632066927-ab7c9ab60908"),
      alt: "Crystal and sapphire drop earrings on a green leaf",
    },
  },
  {
    id: "p-09",
    name: "Minimal dial watch, 38mm",
    href: "/products/minimal-dial-watch",
    price: 1150,
    image: {
      src: unsplash("1524592094714-0f0654e20314"),
      alt: "Watch with a white dial and leather strap held between fingers",
    },
  },
  {
    id: "p-10",
    name: "Round metal sunglasses",
    href: "/products/round-metal-sunglasses",
    price: 420,
    image: {
      src: unsplash("1511499767150-a48a237f0083"),
      alt: "Round gold-frame sunglasses with green lenses",
    },
  },
];

export const editorialPair: Campaign[] = [
  {
    title: "Tailoring",
    cta: "Discover",
    href: "/collections/tailoring",
    image: {
      src: unsplash("1571513722275-4b41940f54b8"),
      alt: "Woman in a white blazer with a red rose pinned to the lapel",
      position: "center 20%",
    },
  },
  {
    title: "Outerwear",
    cta: "Discover",
    href: "/collections/outerwear",
    image: {
      src: unsplash("1554412933-514a83d2f3c8"),
      alt: "Woman in a black ruffled coat and wide-brim hat",
      position: "center 20%",
    },
  },
];

export const servicesImage: SampleImage = {
  src: unsplash("1490481651871-ab68de25d43d"),
  alt: "Light garments hanging on a rail in a bright studio",
};

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

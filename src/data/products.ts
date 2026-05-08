export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'Jewelry' | 'Perfumes' | 'Watches' | 'Apparel';
  description: string;
  isEarlyAccess?: boolean;
  details?: string[];
}

export const products: Product[] = [
  {
    id: '7',
    name: 'EXCLUSIVE: Glint "AURA" Pendant',
    price: 8999,
    image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.35 PM.jpeg',
    category: 'Jewelry',
    description: 'A limited edition pendant reserved for our most loyal members. Represents the pinnacle of Glint craftsmanship.',
    isEarlyAccess: true,
    details: ['Solid Silver Base', 'Custom Aura Engraving', 'Member Exclusive Numbering']
  },
  {
    id: '8',
    name: 'MEMBERS ONLY: Onyx Wristlet',
    price: 4500,
    image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.50 PM (1).jpeg',
    category: 'Jewelry',
    description: 'Deep black onyx beads paired with a polished silver Glint charm.',
    isEarlyAccess: true,
    details: ['Genuine Onyx Stones', 'Elastic Comfort Fit', 'Limited Run']
  },
  {
    id: '1',
    name: 'Iced Cuban Link Chain',
    price: 4999,
    image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.35 PM.jpeg',
    category: 'Jewelry',
    description: 'A premium iced out cuban link chain crafted for the bold. Features high-quality artificial diamonds and a sleek silver finish.',
    details: ['Premium Alloy Base', 'Hand-set AAA+ Grade Lab Diamonds', 'Length: 20 inches', 'Width: 12mm']
  },
  {
    id: '2',
    name: 'Classic Gold Cuban Chain',
    price: 3499,
    image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.50 PM (1).jpeg',
    category: 'Jewelry',
    description: 'A timeless classic gold-plated cuban link chain. Perfect for layering or wearing solo.',
    details: ['18K Gold Plated', 'Durable Lobster Clasp', 'Lead and Nickel Free']
  },
  {
    id: '3',
    name: 'Glint Royale Gold Watch',
    price: 12999,
    image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.16 PM (1).jpeg',
    category: 'Watches',
    description: 'The epitome of elegance. A full gold-tone watch with intricate diamond detailing on the dial and bezel.',
    details: ['Japanese Quartz Movement', 'Water Resistant: 3ATM', 'Stainless Steel Back', 'Adjustable Link Bracelet']
  },
  {
    id: '4',
    name: 'Solitaire Diamond Ring',
    price: 1999,
    image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.05 PM.jpeg',
    category: 'Jewelry',
    description: 'An elegant solitaire ring that shines from every angle. Ideal for special occasions.',
    details: ['Silver Plated Base', 'High Precision Cut Stones', 'Elegant Gift Box Included']
  },
  {
    id: '5',
    name: 'Midnight Bloom Perfume',
    price: 5999,
    image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.04 PM (1).jpeg',
    category: 'Perfumes',
    description: 'A sophisticated blend of floral and woody notes, designed to leave a lasting impression.',
    details: ['Top Notes: Jasmine, Saffron', 'Heart Notes: Amberwood, Ambergris', 'Base Notes: Fir Resin, Cedar']
  },
  {
    id: '6',
    name: 'Diamond Stud Earrings',
    price: 1499,
    image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.13 PM.jpeg',
    category: 'Jewelry',
    description: 'Classic diamond studs that add a touch of sparkle to any outfit.',
    details: ['Sterlings Silver Post', '4-Prong Setting', '0.5 Carat Total Weight Equivalent']
  }
];

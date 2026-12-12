export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  isEarlyAccess?: boolean;
  details?: string[];
  video?: string;
}

export const products: Product[] = [
  {
    id: '7',
    name: 'EXCLUSIVE: Glint "AURA" Pendant',
    price: 8999,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    category: 'Jewelry',
    description: 'A limited edition pendant reserved for our most loyal members. Represents the pinnacle of Glint craftsmanship.',
    isEarlyAccess: true,
    details: ['Solid Silver Base', 'Custom Aura Engraving', 'Member Exclusive Numbering']
  },
  {
    id: '8',
    name: 'MEMBERS ONLY: Onyx Wristlet',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
    category: 'Jewelry',
    description: 'Deep black onyx beads paired with a polished silver Glint charm.',
    isEarlyAccess: true,
    details: ['Genuine Onyx Stones', 'Elastic Comfort Fit', 'Limited Run']
  },
  {
    id: '1',
    name: 'Iced Cuban Link Chain',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    category: 'Jewelry',
    description: 'A premium iced out cuban link chain crafted for the bold. Features high-quality artificial diamonds and a sleek silver finish.',
    details: ['Premium Alloy Base', 'Hand-set AAA+ Grade Lab Diamonds', 'Length: 20 inches', 'Width: 12mm']
  },
  {
    id: '2',
    name: 'Classic Gold Cuban Chain',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=800&q=80',
    category: 'Jewelry',
    description: 'A timeless classic gold-plated cuban link chain. Perfect for layering or wearing solo.',
    details: ['18K Gold Plated', 'Durable Lobster Clasp', 'Lead and Nickel Free']
  },
  {
    id: '3',
    name: 'Glint Royale Gold Watch',
    price: 12999,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    category: 'Watches',
    description: 'The epitome of elegance. A full gold-tone watch with intricate diamond detailing on the dial and bezel.',
    details: ['Japanese Quartz Movement', 'Water Resistant: 3ATM', 'Stainless Steel Back', 'Adjustable Link Bracelet']
  },
  {
    id: '4',
    name: 'Solitaire Diamond Ring',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    category: 'Jewelry',
    description: 'An elegant solitaire ring that shines from every angle. Ideal for special occasions.',
    details: ['Silver Plated Base', 'High Precision Cut Stones', 'Elegant Gift Box Included']
  },
  {
    id: '5',
    name: 'Midnight Bloom Perfume',
    price: 5999,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
    category: 'Perfumes',
    description: 'A sophisticated blend of floral and woody notes, designed to leave a lasting impression.',
    details: ['Top Notes: Jasmine, Saffron', 'Heart Notes: Amberwood, Ambergris', 'Base Notes: Fir Resin, Cedar']
  },
  {
    id: '6',
    name: 'Diamond Stud Earrings',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    category: 'Jewelry',
    description: 'Classic diamond studs that add a touch of sparkle to any outfit.',
    details: ['Sterlings Silver Post', '4-Prong Setting', '0.5 Carat Total Weight Equivalent']
  }
];

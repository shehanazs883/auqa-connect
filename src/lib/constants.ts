import type { Product, Order } from './types';

export const USERS = [
    {
      type: 'farmers',
      title: 'For Farmers',
      description: 'Sell your fresh catch directly to a wider market and get the price you deserve.',
    },
    {
      type: 'buyers',
      title: 'For Buyers',
      description: 'Access the freshest seafood directly from the source, with transparency and trust.',
    },
];

export const HOW_IT_WORKS = {
    farmers: [
      { title: 'Register', description: 'Create your farmer profile in minutes.' },
      { title: 'List Products', description: 'Add your seafood with details and images.' },
      { title: 'Manage Orders', description: 'Track sales and communicate with buyers.' },
    ],
    buyers: [
      { title: 'Browse', description: 'Explore a wide variety of fresh seafood.' },
      { title: 'Order Online', description: 'Place your order with secure payment options.' },
      { title: 'Get Delivery', description: 'Receive fresh seafood right at your doorstep.' },
    ],
};

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Tiger Prawns',
    type: 'Prawn',
    price: 1200,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'tiger prawns',
    availability: 'In Stock',
    farmer: { name: 'Coastal Farms', location: 'Mangalore' },
    description: 'Large prawns with striped shells, perfect for grilling.'
  },
  {
    id: '2',
    name: 'Pomfret (White)',
    type: 'Fish',
    price: 800,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'pomfret fish',
    availability: 'In Stock',
    farmer: { name: 'Ocean Treasures', location: 'Mumbai' },
    description: 'Delicate flavor, used in grills/curries.'
  },
  {
    id: '3',
    name: 'Mud Crab',
    type: 'Crab',
    price: 950,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'mud crab',
    availability: 'In Stock',
    farmer: { name: 'Sundarban Catch', location: 'Kolkata' },
    description: 'Popular for sweet, juicy meat.'
  },
  {
    id: '4',
    name: 'Squid (Calamari)',
    type: 'Other',
    price: 450,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'squid calamari',
    availability: 'Out of Stock',
    farmer: { name: 'Deep Sea Fishery', location: 'Goa' },
    description: 'Soft rings used in fries & grills.'
  },
];


export const ALL_PRODUCTS: Product[] = [
  // Crustaceans
  {
    id: 'p1',
    name: 'Tiger Prawns',
    type: 'Prawn',
    price: 1200,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'tiger prawns',
    availability: 'In Stock',
    farmer: { name: 'Coastal Farms', location: 'Mangalore' },
    description: 'Large prawns with striped shells.'
  },
  {
    id: 'p2',
    name: 'White Prawns',
    type: 'Prawn',
    price: 800,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'white prawns',
    availability: 'In Stock',
    farmer: { name: 'Kerala Catch', location: 'Kochi' },
    description: 'Common freshwater or seawater prawns.'
  },
  {
    id: 'c1',
    name: 'Mud Crab',
    type: 'Crab',
    price: 950,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'mud crab',
    availability: 'In Stock',
    farmer: { name: 'Sundarban Catch', location: 'Kolkata' },
    description: 'Popular for sweet, juicy meat.'
  },
  {
    id: 'c2',
    name: 'Blue Swimming Crab',
    type: 'Crab',
    price: 600,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'blue crab',
    availability: 'Out of Stock',
    farmer: { name: 'Chennai Fisheries', location: 'Chennai' },
    description: 'Smaller, blue-colored crabs.'
  },
  {
    id: 'o1',
    name: 'Lobster',
    type: 'Other',
    price: 2000,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'lobster seafood',
    availability: 'In Stock',
    farmer: { name: 'Ocean Treasures', location: 'Mumbai' },
    description: 'Premium seafood with firm meat.'
  },
  // Fish
  {
    id: 'f1',
    name: 'Rohu',
    type: 'Fish',
    price: 350,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'rohu fish',
    availability: 'In Stock',
    farmer: { name: 'Ganges Fresh', location: 'Varanasi' },
    description: 'Freshwater fish, widely farmed.'
  },
  {
    id: 'f2',
    name: 'King Fish (Surmai)',
    type: 'Fish',
    price: 750,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'king fish surmai',
    availability: 'In Stock',
    farmer: { name: 'Deep Sea Fishery', location: 'Goa' },
    description: 'Premium marine fish, firm & oily.'
  },
  {
    id: 'f3',
    name: 'Pomfret (White)',
    type: 'Fish',
    price: 800,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'pomfret fish',
    availability: 'In Stock',
    farmer: { name: 'Ocean Treasures', location: 'Mumbai' },
    description: 'Delicate flavor, used in grills/curries.'
  },
  {
    id: 'f4',
    name: 'Mackerel (Bangda)',
    type: 'Fish',
    price: 300,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'mackerel fish',
    availability: 'In Stock',
    farmer: { name: 'Coastal Farms', location: 'Mangalore' },
    description: 'Oily fish, rich in omega-3.'
  },
  // Shellfish & Cephalopods
  {
    id: 's1',
    name: 'Squid (Calamari)',
    type: 'Other',
    price: 450,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'squid seafood',
    availability: 'In Stock',
    farmer: { name: 'Deep Sea Fishery', location: 'Goa' },
    description: 'Soft rings used in fries & grills.'
  },
  {
    id: 's2',
    name: 'Mussels',
    type: 'Other',
    price: 300,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'mussels seafood',
    availability: 'Out of Stock',
    farmer: { name: 'Kerala Catch', location: 'Kochi' },
    description: 'Found in shells, mildly sweet meat.'
  },
  // Processed
  {
    id: 'v1',
    name: 'Fish Fillets (Frozen)',
    type: 'Other',
    price: 550,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'fish fillet',
    availability: 'In Stock',
    farmer: { name: 'Processed Foods Inc.', location: 'Visakhapatnam' },
    description: 'Boneless slices of Basa, easy for cooking.'
  }
];

export const FARMER_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Tiger Prawns',
    type: 'Prawn',
    price: 1200,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'prawns seafood',
    availability: 'In Stock',
    farmer: { name: 'Coastal Farms', location: 'Mangalore' },
    description: 'Large prawns with striped shells.'
  },
  {
    id: 'f4',
    name: 'Mackerel (Bangda)',
    type: 'Fish',
    price: 300,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'mackerel fish',
    availability: 'In Stock',
    farmer: { name: 'Coastal Farms', location: 'Mangalore' },
    description: 'Oily fish, rich in omega-3.'
  },
];

export const BUYER_ORDERS: Order[] = [
    {
        id: 'ORD-001',
        product: { name: 'Tiger Prawns', imageUrl: 'https://placehold.co/100x100.png', type: 'Prawn' },
        date: '2023-10-26',
        status: 'Delivered',
        total: 2400,
    },
    {
        id: 'ORD-002',
        product: { name: 'King Fish (Surmai)', imageUrl: 'https://placehold.co/100x100.png', type: 'Fish' },
        date: '2023-10-28',
        status: 'Processing',
        total: 1500,
    },
    {
        id: 'ORD-003',
        product: { name: 'Blue Swimming Crab', imageUrl: 'https://placehold.co/100x100.png', type: 'Crab' },
        date: '2023-10-20',
        status: 'Cancelled',
        total: 600,
    },
];

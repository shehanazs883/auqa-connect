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
    name: 'Jumbo Prawns',
    type: 'Prawn',
    price: 15.99,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'prawns seafood',
    availability: 'In Stock',
    farmer: { name: 'Coastal Farms', location: 'Mangalore' },
    description: 'Fresh, wild-caught jumbo prawns, perfect for grilling.'
  },
  {
    id: '2',
    name: 'King Mackerel',
    type: 'Fish',
    price: 12.50,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'mackerel fish',
    availability: 'In Stock',
    farmer: { name: 'Deep Sea Fishery', location: 'Goa' },
    description: 'Also known as Surmai, ideal for frying and curries.'
  },
  {
    id: '3',
    name: 'Blue Crabs',
    type: 'Crab',
    price: 18.00,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'blue crab',
    availability: 'In Stock',
    farmer: { name: 'Sundarban Catch', location: 'Kolkata' },
    description: 'Sweet and tender blue crabs, a true delicacy.'
  },
  {
    id: '4',
    name: 'Pomfret',
    type: 'Fish',
    price: 22.00,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'pomfret fish',
    availability: 'Out of Stock',
    farmer: { name: 'Ocean Treasures', location: 'Mumbai' },
    description: 'Silver pomfret, prized for its delicate flavor.'
  },
];


export const ALL_PRODUCTS: Product[] = [
  ...FEATURED_PRODUCTS,
  {
    id: '5',
    name: 'Tiger Prawns',
    type: 'Prawn',
    price: 17.50,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'tiger prawns',
    availability: 'In Stock',
    farmer: { name: 'Coastal Farms', location: 'Mangalore' },
    description: 'Large, flavorful tiger prawns for special occasions.'
  },
  {
    id: '6',
    name: 'Indian Salmon',
    type: 'Fish',
    price: 14.00,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'salmon fish',
    availability: 'In Stock',
    farmer: { name: 'Deep Sea Fishery', location: 'Goa' },
    description: 'Rawas fish, known for its firm texture and mild flavor.'
  },
  {
    id: '7',
    name: 'Mud Crabs',
    type: 'Crab',
    price: 20.00,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'mud crab',
    availability: 'In Stock',
    farmer: { name: 'Sundarban Catch', location: 'Kolkata' },
    description: 'Meaty mud crabs, perfect for spicy crab masala.'
  },
  {
    id: '8',
    name: 'Red Snapper',
    type: 'Fish',
    price: 19.50,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'red snapper',
    availability: 'In Stock',
    farmer: { name: 'Ocean Treasures', location: 'Mumbai' },
    description: 'Whole red snapper, great for baking or grilling.'
  },
];

export const FARMER_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Jumbo Prawns',
    type: 'Prawn',
    price: 15.99,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'prawns seafood',
    availability: 'In Stock',
    farmer: { name: 'Coastal Farms', location: 'Mangalore' },
    description: 'Fresh, wild-caught jumbo prawns, perfect for grilling.'
  },
  {
    id: '5',
    name: 'Tiger Prawns',
    type: 'Prawn',
    price: 17.50,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'tiger prawns',
    availability: 'In Stock',
    farmer: { name: 'Coastal Farms', location: 'Mangalore' },
    description: 'Large, flavorful tiger prawns for special occasions.'
  },
];

export const BUYER_ORDERS: Order[] = [
    {
        id: 'ORD-001',
        product: { name: 'Jumbo Prawns', imageUrl: 'https://placehold.co/100x100.png', type: 'Prawn' },
        date: '2023-10-26',
        status: 'Delivered',
        total: 31.98,
    },
    {
        id: 'ORD-002',
        product: { name: 'King Mackerel', imageUrl: 'https://placehold.co/100x100.png', type: 'Fish' },
        date: '2023-10-28',
        status: 'Processing',
        total: 25.00,
    },
    {
        id: 'ORD-003',
        product: { name: 'Blue Crabs', imageUrl: 'https://placehold.co/100x100.png', type: 'Crab' },
        date: '2023-10-20',
        status: 'Cancelled',
        total: 18.00,
    },
];

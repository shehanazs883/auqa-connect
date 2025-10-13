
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
    farmer: { name: 'Coastal Farms', location: 'Visakhapatnam' },
    description: 'Large prawns with striped shells, perfect for grilling.'
  },
  {
    id: 'p2',
    name: 'White Prawns',
    type: 'Prawn',
    price: 800,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'white prawns',
    availability: 'In Stock',
    farmer: { name: 'Godavari Catch', location: 'Bhimavaram' },
    description: 'Common freshwater or seawater prawns, versatile for curries.'
  },
  {
    id: 'p3',
    name: 'Scampi (Langoustine)',
    type: 'Prawn',
    price: 1500,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'scampi langoustine',
    availability: 'In Stock',
    farmer: { name: 'Deep Sea Fishery', location: 'Kakinada' },
    description: 'Known as lobsterette, with a soft shell and delicate flavor.'
  },
  {
    id: 'c1',
    name: 'Mud Crab',
    type: 'Crab',
    price: 950,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'mud crab',
    availability: 'In Stock',
    farmer: { name: 'Krishna Delta Catch', location: 'Machilipatnam' },
    description: 'Popular for its sweet, juicy meat, ideal for crab masala.'
  },
  {
    id: 'c2',
    name: 'Blue Swimming Crab',
    type: 'Crab',
    price: 600,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'blue crab',
    availability: 'Out of Stock',
    farmer: { name: 'Nellore Fisheries', location: 'Nellore' },
    description: 'Smaller, blue-colored crabs with sweet, flaky meat.'
  },
  {
    id: 'o1',
    name: 'Lobster',
    type: 'Other',
    price: 2000,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'lobster seafood',
    availability: 'In Stock',
    farmer: { name: 'Ocean Treasures', location: 'Visakhapatnam' },
    description: 'Premium seafood with firm, succulent meat.'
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
    farmer: { name: 'Rajahmundry Fresh', location: 'Rajahmundry' },
    description: 'A freshwater fish, widely farmed and popular in curries.'
  },
  {
    id: 'f2',
    name: 'Catla',
    type: 'Fish',
    price: 400,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'catla fish',
    availability: 'In Stock',
    farmer: { name: 'Vijayawada Fisheries', location: 'Vijayawada' },
    description: 'A species of Indian carp with a meaty texture.'
  },
  {
    id: 'f3',
    name: 'Tilapia',
    type: 'Fish',
    price: 300,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'tilapia fish',
    availability: 'In Stock',
    farmer: { name: 'Andhra Aqua', location: 'Guntur' },
    description: 'A common farm-raised fish with a mild taste.'
  },
  {
    id: 'f4',
    name: 'Pomfret (White)',
    type: 'Fish',
    price: 800,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'pomfret fish',
    availability: 'In Stock',
    farmer: { name: 'Ocean Treasures', location: 'Visakhapatnam' },
    description: 'Delicate flavor, perfect for grilling or pan-frying.'
  },
  {
    id: 'f5',
    name: 'King Fish (Surmai)',
    type: 'Fish',
    price: 750,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'king fish',
    availability: 'In Stock',
    farmer: { name: 'Deep Sea Fishery', location: 'Kakinada' },
    description: 'A premium marine fish with firm, oily flesh.'
  },
  {
    id: 'f6',
    name: 'Mackerel (Bangda)',
    type: 'Fish',
    price: 300,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'mackerel fish',
    availability: 'In Stock',
    farmer: { name: 'Coastal Farms', location: 'Visakhapatnam' },
    description: 'An oily fish, rich in omega-3 fatty acids.'
  },
  {
    id: 'f7',
    name: 'Sardines',
    type: 'Fish',
    price: 250,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'sardines fish',
    availability: 'In Stock',
    farmer: { name: 'Nellore Catch', location: 'Nellore' },
    description: 'Small, affordable, and highly nutritious fish.'
  },
  {
    id: 'f8',
    name: 'Tuna (Fresh)',
    type: 'Fish',
    price: 900,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'tuna steak',
    availability: 'Out of Stock',
    farmer: { name: 'Vizag Deep Sea', location: 'Visakhapatnam' },
    description: 'Popular for steaks and sushi, with a meaty texture.'
  },
  // Shellfish & Cephalopods
  {
    id: 's1',
    name: 'Squid (Calamari)',
    type: 'Other',
    price: 450,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'squid calamari',
    availability: 'In Stock',
    farmer: { name: 'Deep Sea Fishery', location: 'Kakinada' },
    description: 'Soft rings commonly used in fried snacks and grills.'
  },
  {
    id: 's2',
    name: 'Cuttlefish',
    type: 'Other',
    price: 500,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'cuttlefish seafood',
    availability: 'In Stock',
    farmer: { name: 'Machilipatnam Fisheries', location: 'Machilipatnam' },
    description: 'Similar to squid but with a softer, meatier texture.'
  },
  {
    id: 's3',
    name: 'Octopus',
    type: 'Other',
    price: 700,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'octopus seafood',
    availability: 'Out of Stock',
    farmer: { name: 'Kakinada Catch', location: 'Kakinada' },
    description: 'A unique taste and texture, used in various global cuisines.'
  },
  {
    id: 's4',
    name: 'Clams',
    type: 'Other',
    price: 400,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'clams seafood',
    availability: 'In Stock',
    farmer: { name: 'Bhimavaram Shellfish', location: 'Bhimavaram' },
    description: 'Edible shellfish, commonly used in curries and soups.'
  },
  {
    id: 's5',
    name: 'Mussels',
    type: 'Other',
    price: 300,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'mussels seafood',
    availability: 'Out of Stock',
    farmer: { name: 'Godavari Catch', location: 'Rajahmundry' },
    description: 'Found in shells, with mildly sweet and tender meat.'
  },
  // Processed
  {
    id: 'v1',
    name: 'Dried Prawns',
    type: 'Dry Seafood',
    price: 200,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'dried prawns',
    availability: 'In Stock',
    farmer: { name: 'Coastal Dried Foods', location: 'Kakinada' },
    description: 'Sun-dried for a longer shelf life and concentrated flavor.'
  },
  {
    id: 'v2',
    name: 'Dried Fish (Bombay duck)',
    type: 'Dry Seafood',
    price: 150,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'dried fish',
    availability: 'In Stock',
    farmer: { name: 'Vizag Dry Fish', location: 'Visakhapatnam' },
    description: 'Used in pickles, curries, and as a side dish.'
  },
  {
    id: 'v3',
    name: 'Seafood Pickles',
    type: 'Pickle',
    price: 350,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'seafood pickle',
    availability: 'In Stock',
    farmer: { name: 'Andhra Pickles', location: 'Guntur' },
    description: 'Spicy and tangy prawn or fish pickle, a popular condiment.'
  },
  {
    id: 'v4',
    name: 'Marinated Prawns',
    type: 'Ready to Eat',
    price: 900,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'marinated prawns',
    availability: 'In Stock',
    farmer: { name: 'Ready-to-Cook Seafoods', location: 'Vijayawada' },
    description: 'Pre-spiced and ready to cook for your convenience.'
  },
  {
    id: 'v5',
    name: 'Fish Fillets (Frozen)',
    type: 'Ready to Fry',
    price: 550,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'fish fillet',
    availability: 'In Stock',
    farmer: { name: 'Processed Foods Inc.', location: 'Visakhapatnam' },
    description: 'Boneless slices of Basa or Tilapia, perfect for easy cooking.'
  },
  {
    id: 'v6',
    name: 'Ready-to-Fry Fish',
    type: 'Ready to Fry',
    price: 600,
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'fried fish',
    availability: 'In Stock',
    farmer: { name: 'Quick Meals Co.', location: 'Vijayawada' },
    description: 'Breaded or masala-coated fish, ready for the frying pan.'
  },
];

export const FEATURED_PRODUCTS: Product[] = ALL_PRODUCTS.filter(p => ['p1', 'f4', 'c1', 's1'].includes(p.id));

export const FARMER_PRODUCTS: Product[] = ALL_PRODUCTS.filter(p => ['p1', 'f6'].includes(p.id));

export const BUYER_ORDERS: Order[] = [
    {
        id: 'ORD-001',
        product: { name: 'Tiger Prawns', imageUrl: 'https://placehold.co/40x40.png', type: 'Prawn', dataAiHint: 'tiger prawns' },
        date: '2023-10-26',
        status: 'Delivered',
        total: 2400,
    },
    {
        id: 'ORD-002',
        product: { name: 'King Fish (Surmai)', imageUrl: 'https://placehold.co/40x40.png', type: 'Fish', dataAiHint: 'king fish' },
        date: '2023-10-28',
        status: 'Out for Delivery',
        total: 1500,
    },
    {
        id: 'ORD-003',
        product: { name: 'Blue Swimming Crab', imageUrl: 'https://placehold.co/40x40.png', type: 'Crab', dataAiHint: 'blue crab' },
        date: '2023-10-20',
        status: 'Cancelled',
        total: 600,
    },
     {
        id: 'ORD-004',
        product: { name: 'Rohu', imageUrl: 'https://placehold.co/40x40.png', type: 'Fish', dataAiHint: 'rohu fish' },
        date: '2023-10-29',
        status: 'Processing',
        total: 700,
    },
];

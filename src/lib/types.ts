export type Product = {
  id: string;
  name: string;
  type: 'Prawn' | 'Crab' | 'Fish' | 'Dry Seafood' | 'Pickle' | 'Ready to Fry' | 'Ready to Eat' | 'Other';
  price: number;
  imageUrl: string;
  availability: 'In Stock' | 'Out of Stock';
  farmer: {
    name: string;
    location: string;
  };
  description: string;
  dataAiHint?: string;
};

export type UserRole = 'farmer' | 'buyer';

export type Order = {
  id: string;
  product: Pick<Product, 'name' | 'imageUrl' | 'type' | 'dataAiHint'>;
  date: string;
  status: 'Delivered' | 'Processing' | 'Cancelled' | 'Out for Delivery';
  total: number;
};

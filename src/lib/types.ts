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
  reviews?: Review[];
};

export type UserRole = 'farmer' | 'buyer';

export type Order = {
  id: string;
  product: Pick<Product, 'id' |'name' | 'imageUrl' | 'type' | 'dataAiHint'>;
  date: string;
  status: 'Delivered' | 'Processing' | 'Cancelled' | 'Out for Delivery';
  total: number;
};

export type Review = {
  id: string;
  user: {
    name: string;
    avatarUrl: string;
  };
  rating: number;
  title: string;
  comment: string;
  imageUrl?: string;
  date: string;
}

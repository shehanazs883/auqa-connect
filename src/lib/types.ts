
export type Product = {
  id: string;
  name: string;
  type: 'Prawn' | 'Crab' | 'Fish' | 'Dry Seafood' | 'Pickle' | 'Ready to Fry' | 'Ready to Eat' | 'Other';
  price: number;
  imageUrl: string;
  availability: 'In Stock' | 'Out of Stock';
  farmer: Farmer;
  description: string;
  dataAiHint?: string;
  reviews?: Review[];
};

export type CartItem = {
  product: Product;
  quantity: number;
}

export type Farmer = {
  id: string;
  name: string;
  location: string;
};

export type UserRole = 'farmer' | 'buyer';

export type Order = {
  id: string;
  products: {productId: string, quantityKg: number}[];
  date: string;
  status: 'Delivered' | 'Processing' | 'Cancelled' | 'Out for Delivery' | 'Shipped';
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

export interface UpcomingDelivery extends Order {
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    pincode: string;
    phone: string;
  };
   product: Pick<Product, 'id' |'name' | 'imageUrl' | 'type' | 'dataAiHint'>;
}

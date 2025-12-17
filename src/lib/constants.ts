
import type { Product, Order, Review, Farmer, UpcomingDelivery } from './types';
import productsData from './data/products.json';
import reviewsData from './data/reviews.json';
import ordersData from './data/orders.json';
import farmersData from './data/farmers.json';

const allReviews: Review[] = reviewsData;
const allFarmers: Farmer[] = farmersData;

export const ALL_PRODUCTS: Product[] = productsData.map(p => {
    const farmer = allFarmers.find(f => f.id === p.farmerId);
    if (!farmer) {
        throw new Error(`Farmer with id ${p.farmerId} not found for product ${p.id}`);
    }
    return {
        ...p,
        farmer: farmer,
        reviews: allReviews.filter(r => p.reviewIds.includes(r.id)),
    } as Product;
});

export const BUYER_ORDERS: (Order & Partial<UpcomingDelivery>)[] = ordersData.map(o => {
    const product = ALL_PRODUCTS.find(p => p.id === o.productId);
     if (!product) {
        throw new Error(`Product with id ${o.productId} not found for order ${o.id}`);
    }
    return {
        id: o.id,
        products: [{productId: o.productId, quantityKg: 1}], // Assuming quantity 1 for mock
        product: { 
            id: product.id, 
            name: product.name, 
            imageUrl: product.imageUrl, 
            type: product.type,
            dataAiHint: product.dataAiHint
        },
        date: o.date,
        status: o.status as Order['status'],
        total: o.total,
        shippingAddress: (o as any).shippingAddress
    };
});


export const FEATURED_PRODUCTS: Product[] = ALL_PRODUCTS.filter(p => ['p1', 'f4', 'c1', 's1'].includes(p.id));

export const FARMER_PRODUCTS: Product[] = ALL_PRODUCTS.filter(p => ['p1', 'p2', 'f5', 'f6', 's1'].includes(p.id));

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

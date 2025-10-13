
'use client';

import { useCart } from '@/context/CartContext';
import { useToast } from '@/hooks/use-toast';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';


export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const isAvailable = product.availability === 'In Stock';

  const handleAddToCart = () => {
    addToCart(product);
    toast({
        title: "Added to Cart",
        description: `${product.name} has been added to your cart.`
    })
  }

  return (
    <div className="flex gap-4">
        <Button size="lg" className="flex-1" disabled={!isAvailable} onClick={handleAddToCart}>
            <ShoppingCart className="mr-2" />
            Add to Cart
        </Button>
        <Badge className="h-auto text-base" variant={isAvailable ? 'default' : 'destructive'}>
            {product.availability}
        </Badge>
    </div>
  );
}

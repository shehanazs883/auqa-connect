'use client';

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/lib/types';
import { MapPin, ShoppingCart, Tag } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();
  const isAvailable = product.availability === 'In Stock';

  const handleAddToCart = () => {
    toast({
      title: 'Added to Cart!',
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="p-0 relative">
        <Badge className="absolute top-2 right-2 z-10" variant={isAvailable ? 'default' : 'destructive'}>
            {product.availability}
        </Badge>
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={400}
          height={300}
          className="object-cover w-full h-48"
          data-ai-hint={product.dataAiHint}
        />
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Badge variant="secondary" className="mb-2">{product.type}</Badge>
        <CardTitle className="text-lg font-semibold mb-2">{product.name}</CardTitle>
        <div className="text-sm text-muted-foreground space-y-2">
            <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                <span>{product.farmer.name}, {product.farmer.location}</span>
            </div>
            <div className="flex items-center">
                <Tag className="w-4 h-4 mr-2" />
                <span className="text-lg font-bold text-primary">₹{product.price.toFixed(0)}/kg</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" disabled={!isAvailable} onClick={handleAddToCart}>
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}

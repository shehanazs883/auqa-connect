
'use client';

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/lib/types';
import { MapPin, ShoppingCart, Tag, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

function getAverageRating(reviews: any[]) {
  if (!reviews || reviews.length === 0) return 0;
  const total = reviews.reduce((acc, review) => acc + review.rating, 0);
  return total / reviews.length;
}


export function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();
  const { addToCart } = useCart();
  const isAvailable = product.availability === 'In Stock';
  const averageRating = getAverageRating(product.reviews || []);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: 'Added to Cart!',
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Link href={`/products/${product.id}`} className="flex">
        <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 w-full">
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
            <div className="flex justify-between items-start">
                <Badge variant="secondary" className="mb-2">{product.type}</Badge>
                {averageRating > 0 && (
                <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-accent fill-accent" />
                    <span className="text-sm font-semibold">{averageRating.toFixed(1)}</span>
                </div>
                )}
            </div>
            <CardTitle className="text-lg font-semibold mb-2 mt-1">{product.name}</CardTitle>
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
    </Link>
  );
}

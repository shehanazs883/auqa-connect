
'use client';

import { ALL_PRODUCTS } from '@/lib/constants';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MapPin, ShoppingCart, Tag, User, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/hooks/use-toast';


function getAverageRating(reviews: any[]) {
  if (!reviews || reviews.length === 0) return 0;
  const total = reviews.reduce((acc, review) => acc + review.rating, 0);
  return total / reviews.length;
}

export default function ProductDetailPage({ params }: { params: { productId: string } }) {
  const product = ALL_PRODUCTS.find((p) => p.id === params.productId);
  const { addToCart } = useCart();
  const { toast } = useToast();

  if (!product) {
    notFound();
  }
  
  const averageRating = getAverageRating(product.reviews || []);
  const isAvailable = product.availability === 'In Stock';

  const handleAddToCart = () => {
    addToCart(product);
    toast({
        title: "Added to Cart",
        description: `${product.name} has been added to your cart.`
    })
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Image */}
        <div className="relative aspect-square">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover rounded-lg shadow-lg"
            data-ai-hint={product.dataAiHint}
          />
        </div>

        {/* Product Details */}
        <div>
          <Badge variant="secondary" className="mb-2">
            {product.type}
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold font-headline mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-4">
             {averageRating > 0 && (
                <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`h-5 w-5 ${
                        i < Math.round(averageRating) ? 'text-accent fill-accent' : 'text-muted-foreground/50'
                        }`}
                    />
                    ))}
                    <span className="text-muted-foreground ml-2 text-sm">({product.reviews?.length} reviews)</span>
                </div>
            )}
          </div>

          <p className="text-muted-foreground mb-6">{product.description}</p>

          <Card className="bg-primary/5 mb-6">
            <CardContent className="p-4 space-y-3">
               <div className="flex items-center">
                    <Tag className="w-5 h-5 mr-3 text-primary" />
                    <span className="text-2xl font-bold text-primary">₹{product.price.toFixed(0)}/kg</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-5 h-5 mr-3 text-primary" />
                    <span>Sold by {product.farmer.name}, {product.farmer.location}</span>
                </div>
            </CardContent>
          </Card>
          
          <div className="flex gap-4">
             <Button size="lg" className="flex-1" disabled={!isAvailable} onClick={handleAddToCart}>
                <ShoppingCart className="mr-2" />
                Add to Cart
            </Button>
            <Badge className="h-auto text-base" variant={isAvailable ? 'default' : 'destructive'}>
                {product.availability}
            </Badge>
          </div>
        </div>
      </div>
      
      <Separator className="my-12" />

      {/* Customer Reviews */}
      <div>
        <h2 className="text-2xl font-bold font-headline mb-6">Customer Reviews</h2>
        {product.reviews && product.reviews.length > 0 ? (
          <div className="space-y-8">
            {product.reviews.map((review) => (
              <Card key={review.id}>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={review.user.avatarUrl} alt={review.user.name} />
                                <AvatarFallback>{review.user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{review.user.name}</p>
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-4 w-4 ${
                                            i < review.rating ? 'text-accent fill-accent' : 'text-muted-foreground/50'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                    </div>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-2">
                        <p className="font-semibold">{review.title}</p>
                        <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                    {review.imageUrl && (
                        <div className="relative aspect-video rounded-lg overflow-hidden">
                           <Image
                                src={review.imageUrl}
                                alt={`Review for ${product.name}`}
                                fill
                                className="object-cover"
                                data-ai-hint="seafood dish"
                            />
                        </div>
                    )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
           <Card className="flex flex-col items-center justify-center p-12 border-2 border-dashed">
                <MessageSquare className="h-10 w-10 text-muted-foreground mb-4"/>
                <h3 className="text-xl font-semibold">No Reviews Yet</h3>
                <p className="text-muted-foreground mt-2">Be the first to share your thoughts on this product!</p>
            </Card>
        )}
      </div>
    </div>
  );
}

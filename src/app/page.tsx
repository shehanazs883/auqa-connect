import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/products/ProductCard';
import { USERS, HOW_IT_WORKS, FEATURED_PRODUCTS } from '@/lib/constants';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 text-center text-primary-foreground overflow-hidden">
        <div className="absolute inset-0">
            <Image
                src="https://placehold.co/1600x900.png"
                alt="Seafood background"
                fill
                className="object-cover"
                data-ai-hint="seafood market"
            />
            <div className="absolute inset-0 bg-primary/70"></div>
        </div>

        <div className="container mx-auto px-4 relative">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4">
            Fresh Catch, Direct from the Source.
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            AquaConnect links seafood farmers directly with you. Experience unparalleled freshness and support local communities.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/products">
              Browse Seafood <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-headline">How AquaConnect Works</h2>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {USERS.map((user) => (
              <div key={user.type} className="p-8 rounded-lg border shadow-sm">
                <h3 className="text-2xl font-semibold mb-4 text-primary font-headline">{user.title}</h3>
                <p className="text-muted-foreground mb-6">{user.description}</p>
                <ul className="space-y-3">
                  {HOW_IT_WORKS[user.type].map((step, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary mr-3 mt-1 shrink-0" />
                      <span><strong>{step.title}:</strong> {step.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-headline">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-card py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4 font-headline">Ready to Dive In?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                Whether you're a farmer looking to expand your reach or a buyer craving the freshest seafood, AquaConnect is your port of call.
            </p>
            <div className="flex justify-center gap-4">
                 <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href="/register?role=farmer">Join as a Farmer</Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                    <Link href="/register?role=buyer">Start Buying</Link>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}

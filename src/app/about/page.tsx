import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary mb-6">
                        About AquaConnect
                    </h1>
                    <p className="text-lg text-muted-foreground mb-4">
                        AquaConnect was born from a simple idea: to bridge the gap between dedicated seafood farmers and discerning consumers. We saw that farmers weren't getting the prices they deserved due to a long chain of middlemen, while buyers were missing out on the freshness that comes from a direct-from-source purchase.
                    </p>
                    <p className="text-lg text-muted-foreground mb-4">
                        Our mission is to create a transparent, efficient, and fair marketplace. By leveraging technology, we empower local fishing communities to thrive and provide households and businesses with access to the highest quality seafood imaginable.
                    </p>
                    <p className="text-lg text-muted-foreground">
                        We believe in sustainability, community, and the simple joy of a fresh, delicious meal. Join us in our journey to revolutionize the seafood industry.
                    </p>
                </div>
                <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-xl">
                     <Image
                        src="https://placehold.co/600x400.png"
                        alt="Fishermen working"
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint="fishermen community"
                    />
                </div>
            </div>
        </div>
    );
}

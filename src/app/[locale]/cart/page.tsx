
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { cartItems, removeFromCart, updateQuantity } = useCart();

    // Safely filter for items that have a product and a numeric price.
    const validCartItems = cartItems.filter(item => item.product && typeof item.product.price === 'number');

    const subtotal = validCartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const total = subtotal + shipping;

    return (
        <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Your Shopping Cart</h1>
            </div>

            {validCartItems.length > 0 ? (
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-2">
                        <Card>
                            <CardContent className="p-0">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Product</TableHead>
                                            <TableHead>Quantity (kg)</TableHead>
                                            <TableHead className="text-right">Price</TableHead>
                                            <TableHead className="text-right">Total</TableHead>
                                            <TableHead></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {validCartItems.map(item => (
                                            <TableRow key={item.product.id}>
                                                <TableCell>
                                                    <div className="flex items-center gap-4">
                                                        <Image
                                                            src={item.product.imageUrl}
                                                            alt={item.product.name}
                                                            width={64}
                                                            height={64}
                                                            className="rounded-lg object-cover"
                                                            data-ai-hint={item.product.dataAiHint}
                                                        />
                                                        <div>
                                                            <p className="font-semibold">{item.product.name}</p>
                                                            <p className="text-sm text-muted-foreground">{item.product.type}</p>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Input 
                                                        type="number" 
                                                        value={item.quantity} 
                                                        className="w-20" 
                                                        onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value, 10))}
                                                        min="1"
                                                    />
                                                </TableCell>
                                                <TableCell className="text-right">₹{item.product.price.toFixed(0)}</TableCell>
                                                <TableCell className="text-right">₹{(item.product.price * item.quantity).toFixed(0)}</TableCell>
                                                <TableCell>
                                                    <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id)}>
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="md:col-span-1">
                        <Card>
                            <CardHeader>
                                <CardTitle>Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between">
                                    <p className="text-muted-foreground">Subtotal</p>
                                    <p>₹{subtotal.toFixed(0)}</p>
                                </div>
                                <div className="flex justify-between">
                                    <p className="text-muted-foreground">Shipping</p>
                                    <p>₹{shipping.toFixed(0)}</p>
                                </div>
                                <div className="flex justify-between font-bold text-lg">
                                    <p>Total</p>
                                    <p>₹{total.toFixed(0)}</p>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full" size="lg" asChild>
                                    <Link href="/checkout">
                                        Proceed to Checkout <ArrowRight className="ml-2" />
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            ) : (
                <div className="text-center py-20">
                    <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
                    <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
                    <Button asChild>
                        <Link href="/products">Start Shopping</Link>
                    </Button>
                </div>
            )}
        </div>
    );
}

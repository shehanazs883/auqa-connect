
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Lock } from "lucide-react";

export default function CheckoutPage() {

    // In a real app, this would come from your cart state
    const subtotal = 1200 + 800;
    const shipping = 50;
    const total = subtotal + shipping;

    return (
        <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Checkout</h1>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form className="grid gap-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="first-name">First Name</Label>
                                        <Input id="first-name" placeholder="John" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="last-name">Last Name</Label>
                                        <Input id="last-name" placeholder="Doe" />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input id="address" placeholder="123 Ocean Ave" />
                                </div>
                                <div className="grid md:grid-cols-3 gap-4">
                                    <div className="grid gap-2 md:col-span-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" placeholder="Coastal City" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="pincode">Pincode</Label>
                                        <Input id="pincode" placeholder="12345" />
                                    </div>
                                </div>
                                 <div className="grid gap-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                                </div>
                            </form>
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
                            <Separator />
                            <div className="flex justify-between font-bold text-lg">
                                <p>Total</p>
                                <p>₹{total.toFixed(0)}</p>
                            </div>
                        </CardContent>
                        <CardFooter className="flex-col items-stretch space-y-4">
                            <Button className="w-full" size="lg">
                                Place Order
                            </Button>
                             <div className="flex items-center justify-center text-sm text-muted-foreground">
                                <Lock className="h-4 w-4 mr-2" />
                                Secure Payment
                            </div>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}

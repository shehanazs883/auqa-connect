
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CreditCard, Lock, Milestone, Truck } from "lucide-react";

const LOCAL_PINCODES = ['12345', '53001', '53003'];

export default function CheckoutPage() {
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [pincode, setPincode] = useState('');
    const [deliveryEstimate, setDeliveryEstimate] = useState('Within 24-48 hours');

    // In a real app, this would come from your cart state
    const subtotal = 1200 + 800;
    const shipping = 50;
    const total = subtotal + shipping;

    useEffect(() => {
        if (LOCAL_PINCODES.includes(pincode)) {
            setDeliveryEstimate('Today, within 4 hours');
        } else if (pincode.length >= 5) {
            setDeliveryEstimate('Within 24-48 hours');
        } else {
            setDeliveryEstimate('Enter pincode for estimate');
        }
    }, [pincode]);

    return (
        <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Checkout</h1>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
                <div className="md:col-span-2 space-y-8">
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
                                        <Input 
                                            id="pincode" 
                                            placeholder="12345" 
                                            value={pincode}
                                            onChange={(e) => setPincode(e.target.value)}
                                        />
                                    </div>
                                </div>
                                 <div className="grid gap-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Payment Method</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid gap-4">
                                <Label className="flex items-center gap-4 border rounded-md p-4 cursor-pointer hover:bg-accent/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                                     <RadioGroupItem value="card" id="card" />
                                     <CreditCard className="h-6 w-6" />
                                     <div className="grid gap-1.5">
                                        <span className="font-medium">Credit/Debit Card</span>
                                        <span className="text-sm text-muted-foreground">Pay with your Visa, Mastercard, or RuPay card.</span>
                                     </div>
                                </Label>
                                <Label className="flex items-center gap-4 border rounded-md p-4 cursor-pointer hover:bg-accent/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                                     <RadioGroupItem value="upi" id="upi" />
                                     <Milestone className="h-6 w-6" />
                                     <div className="grid gap-1.5">
                                        <span className="font-medium">UPI</span>
                                        <span className="text-sm text-muted-foreground">Pay with any UPI app like Google Pay, PhonePe.</span>
                                     </div>
                                </Label>
                                <Label className="flex items-center gap-4 border rounded-md p-4 cursor-pointer hover:bg-accent/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                                     <RadioGroupItem value="cod" id="cod" />
                                     <div className="h-6 w-6 font-bold text-lg flex items-center justify-center">₹</div>
                                     <div className="grid gap-1.5">
                                        <span className="font-medium">Cash on Delivery</span>
                                        <span className="text-sm text-muted-foreground">Pay in cash when your order is delivered.</span>
                                     </div>
                                </Label>
                            </RadioGroup>

                             {paymentMethod === 'card' && (
                                <div className="mt-6 grid gap-4 animate-in fade-in-20">
                                    <div className="grid gap-2">
                                        <Label htmlFor="card-number">Card Number</Label>
                                        <Input id="card-number" placeholder="XXXX XXXX XXXX XXXX" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="expiry-date">Expiry Date</Label>
                                            <Input id="expiry-date" placeholder="MM/YY" />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="cvc">CVC</Label>
                                            <Input id="cvc" placeholder="123" />
                                        </div>
                                    </div>
                                </div>
                            )}

                        </CardContent>
                    </Card>

                </div>
                <div className="md:col-span-1">
                    <Card className="sticky top-24">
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
                        <Separator />
                         <CardContent className="pt-4">
                            <div className="flex items-center text-sm text-muted-foreground">
                                <Truck className="h-5 w-5 mr-3 text-primary" />
                                <div>
                                    <p className="font-semibold text-foreground">Estimated Delivery</p>
                                    <p>{deliveryEstimate}</p>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex-col items-stretch space-y-4 mt-2">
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

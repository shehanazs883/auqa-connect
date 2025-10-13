
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CreditCard, Lock, Truck, Loader2 } from "lucide-react";
import Image from 'next/image';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { addDoc, collection, serverTimestamp, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useCart } from '@/context/CartContext';
import { useDoc } from '@/firebase/firestore/use-doc';
import { sendOrderConfirmationSms } from '@/lib/notifications';
import { ALL_PRODUCTS } from '@/lib/constants';

export default function CheckoutPage() {
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [loading, setLoading] = useState(false);
    
    // Shipping form state
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [pincode, setPincode] = useState('');
    const [phone, setPhone] = useState('');

    const [deliveryEstimate, setDeliveryEstimate] = useState('Calculating...');

    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const router = useRouter();
    const { cartItems, clearCart } = useCart();
    
    const userDocRef = useMemoFirebase(() => {
        if (firestore && user?.uid) {
            return doc(firestore, 'users', user.uid);
        }
        return null;
    }, [firestore, user?.uid]);
    
    const { data: userProfile } = useDoc(userDocRef);

    useEffect(() => {
        if (userProfile) {
            setFirstName(userProfile.firstName || '');
            setLastName(userProfile.lastName || '');
            setPhone(userProfile.phone || '');
        }
    }, [userProfile]);

    useEffect(() => {
        const today = new Date();
        const deliveryDate = new Date(today);
        deliveryDate.setDate(today.getDate() + 5); // 5 days from now
        setDeliveryEstimate(deliveryDate.toLocaleDateString('en-IN', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }));
    }, []);


    const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const total = subtotal + shipping;

    const handlePlaceOrder = async () => {
        if (!user || !firestore) {
            toast({
                title: "Authentication Error",
                description: "You must be logged in to place an order.",
                variant: "destructive",
            });
            return;
        }

        if (cartItems.length === 0) {
            toast({
                title: "Empty Cart",
                description: "You cannot place an order with an empty cart.",
                variant: "destructive",
            });
            return;
        }

        setLoading(true);

        const orderData = {
            buyerId: user.uid,
            products: cartItems.map(item => {
                const product = ALL_PRODUCTS.find(p => p.id === item.product.id);
                return { 
                    productId: item.product.id, 
                    quantityKg: item.quantity,
                    farmerId: product?.farmer.id || 'unknown'
                };
            }),
            totalAmount: total,
            paymentMethod: paymentMethod,
            orderDate: serverTimestamp(),
            status: "Processing",
            shippingAddress: {
                firstName,
                lastName,
                address,
                city,
                pincode,
                phone,
            }
        };

        const ordersCollection = collection(firestore, 'orders');

        addDoc(ordersCollection, orderData)
            .then((docRef) => {
                toast({
                    title: "Order Placed Successfully!",
                    description: `Your order #${docRef.id.substring(0,7)} has been placed.`,
                });
                if(phone){
                    sendOrderConfirmationSms(phone, docRef.id, total);
                }
                clearCart();
                router.push('/dashboard/buyer');
            })
            .catch(error => {
                console.error("Error placing order:", error);
                
                errorEmitter.emit(
                    'permission-error',
                    new FirestorePermissionError({
                        path: ordersCollection.path,
                        operation: 'create',
                        requestResourceData: orderData,
                    })
                );
                
                toast({
                    title: "Failed to place order",
                    description: "There was an issue submitting your order. Please check your permissions and try again.",
                    variant: "destructive",
                });
            })
            .finally(() => {
                setLoading(false);
            });
    };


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
                                        <Input id="first-name" placeholder="John" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="last-name">Last Name</Label>
                                        <Input id="last-name" placeholder="Doe" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input id="address" placeholder="123 Ocean Ave" value={address} onChange={(e) => setAddress(e.target.value)} required />
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" placeholder="Coastal City" value={city} onChange={(e) => setCity(e.target.value)} required />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="pincode">Pincode</Label>
                                        <Input 
                                            id="pincode" 
                                            placeholder="12345" 
                                            value={pincode}
                                            onChange={(e) => setPincode(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                 <div className="grid gap-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input id="phone" type="tel" placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} required />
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
                                
                                <div className="border rounded-md has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5">
                                    <Label className="flex items-center gap-4 p-4 cursor-pointer hover:bg-accent/50 ">
                                        <RadioGroupItem value="upi" id="upi" />
                                        <div className="w-6 h-6 flex items-center justify-center">
                                            <svg width="48" height="16" viewBox="0 0 48 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M2.10938 10.25H4.26562V13H6.28125V2.75H4.26562V5.5H2.10938V2.75H0.09375V13H2.10938V10.25Z" fill="#595959"/>
                                                <path d="M12.0156 2.75H9.28125L6.89062 8.75V2.75H4.875V13H6.89062L9.28125 6.875V13H11.2969L11.3281 13H12.0156V2.75Z" fill="#595959"/>
                                                <path d="M13.6094 2.75V13H15.625V5.5H17.7812V13H19.7969V5.5H21.9531V13H23.9688V2.75H13.6094Z" fill="#595959"/>
                                                <path d="M28.7188 13H31.1406L28.1875 2.75H25.75L22.8125 13H25.2188L25.8281 11.1562H28.1094L28.7188 13ZM26.2344 9.39062L27.4219 5.71875L28.6094 9.39062H26.2344Z" fill="#F26522"/>
                                                <path d="M37.3438 11.2344V2.75H35.3281V11.2344C35.3281 12.0312 34.7031 12.3906 33.7969 12.3906C32.8906 12.3906 32.2656 12.0312 32.2656 11.2344V2.75H30.25V11.2344C30.25 12.6094 30.9844 13.5 32.7031 13.5C33.6406 13.5 34.3438 13.25 34.7969 12.8281C35.2188 13.25 35.9531 13.5 36.8594 13.5C38.5781 13.5 39.3594 12.6094 39.3594 11.2344V2.75H37.3438Z" fill="#F26522"/>
                                                <path d="M48 2.75H45.2656L42.875 8.75V2.75H40.8594V13H42.875L45.2656 6.875V13H47.2812L47.3125 13H48V2.75Z" fill="#F26522"/>
                                            </svg>
                                        </div>
                                        <div className="grid gap-1.5 flex-1">
                                            <span className="font-medium">UPI</span>
                                            <span className="text-sm text-muted-foreground">Pay with any UPI app</span>
                                        </div>
                                    </Label>
                                    {paymentMethod === 'upi' && (
                                        <div className="p-4 pt-0 animate-in fade-in-20">
                                            <Separator className="mb-4"/>
                                            <p className="text-sm text-muted-foreground mb-4">Select your preferred UPI app:</p>
                                            <div className="flex items-center gap-4">
                                                <div className="flex flex-col items-center gap-2 cursor-pointer">
                                                    <Image src="https://picsum.photos/seed/gpay/64/64" alt="Google Pay" width={48} height={48} className="rounded-full border" data-ai-hint="google pay logo" />
                                                    <span className="text-xs font-medium">Google Pay</span>
                                                </div>
                                                <div className="flex flex-col items-center gap-2 cursor-pointer">
                                                    <Image src="https://picsum.photos/seed/phonepe/64/64" alt="PhonePe" width={48} height={48} className="rounded-full border" data-ai-hint="phonepe logo" />
                                                    <span className="text-xs font-medium">PhonePe</span>
                                                </div>
                                                <div className="flex flex-col items-center gap-2 cursor-pointer">
                                                    <Image src="https://picsum.photos/seed/fampay/64/64" alt="FamPay" width={48} height={48} className="rounded-full border" data-ai-hint="fampay logo" />
                                                    <span className="text-xs font-medium">FamPay</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                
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
                            {cartItems.length > 0 ? (
                                cartItems.map(item => (
                                    <div key={item.product.id} className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-3">
                                            <Image src={item.product.imageUrl} alt={item.product.name} width={40} height={40} className="rounded-md" data-ai-hint={item.product.dataAiHint} />
                                            <div>
                                                <p className="font-medium">{item.product.name}</p>
                                                <p className="text-muted-foreground">Qty: {item.quantity}kg</p>
                                            </div>
                                        </div>
                                        <p>₹{(item.product.price * item.quantity).toFixed(0)}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-muted-foreground text-center">Your cart is empty.</p>
                            )}
                            <Separator />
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
                             <Button className="w-full" size="lg" onClick={handlePlaceOrder} disabled={loading || cartItems.length === 0}>
                                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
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

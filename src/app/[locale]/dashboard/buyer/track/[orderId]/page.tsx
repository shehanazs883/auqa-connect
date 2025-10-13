'use client';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { BUYER_ORDERS } from "@/lib/constants";
import {notFound} from "next/navigation";
import { CheckCircle, Package, Truck, Home } from "lucide-react";
import Image from "next/image";

export default function TrackOrderPage({ params }: { params: { orderId: string } }) {
    const order = BUYER_ORDERS.find(o => o.id === params.orderId);

    if (!order) {
        notFound();
    }
    
    const statusSteps = [
        { name: "Order Placed", status: "Processing", icon: Package },
        { name: "Out for Delivery", status: "Out for Delivery", icon: Truck },
        { name: "Delivered", status: "Delivered", icon: Home },
    ];
    
    const currentStatusIndex = statusSteps.findIndex(step => step.status === order.status);
    const progressPercentage = currentStatusIndex >= 0 ? ((currentStatusIndex + 1) / statusSteps.length) * 100 : 0;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Track Order: {order.id}</CardTitle>
                <CardDescription>
                    Tracking details for your order of {order.product.name}.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div>
                     <div className="flex items-center space-x-4 mb-6">
                        <Image
                            src={order.product.imageUrl}
                            alt={order.product.name}
                            width={80}
                            height={80}
                            className="rounded-lg"
                            data-ai-hint={order.product.dataAiHint}
                        />
                        <div>
                            <h3 className="font-semibold text-lg">{order.product.name}</h3>
                            <p className="text-muted-foreground">Total: ₹{order.total.toFixed(0)}</p>
                            <p className="text-sm text-muted-foreground">Order Date: {order.date}</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold">Order Status</h3>
                        <Progress value={progressPercentage} className="w-full" />
                        <div className="flex justify-between">
                            {statusSteps.map((step, index) => (
                                <div key={step.name} className="flex flex-col items-center">
                                    <div className={`flex items-center justify-center rounded-full h-10 w-10 ${index <= currentStatusIndex ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                                        <step.icon className="h-5 w-5" />
                                    </div>
                                    <p className="text-xs mt-2 text-center">{step.name}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <Separator />

                <div>
                    <h3 className="font-semibold mb-4">Live Location</h3>
                    <div className="relative h-80 w-full bg-muted rounded-lg overflow-hidden">
                        <Image
                            src="https://picsum.photos/seed/deliverymap/800/400"
                            alt="Map showing delivery location"
                            layout="fill"
                            objectFit="cover"
                            data-ai-hint="delivery map"
                        />
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <div className="relative">
                                <Truck className="h-10 w-10 text-primary-foreground bg-primary p-2 rounded-full shadow-lg" />
                                <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full animate-ping"></div>
                                <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <p className="text-xs text-muted-foreground">
                    Estimated Delivery: Today, between 4:00 PM - 6:00 PM
                </p>
            </CardFooter>
        </Card>
    );
}

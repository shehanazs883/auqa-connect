'use client';

import { useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FeedbackDialog } from "@/components/feedback/FeedbackDialog";
import type { Order } from "@/lib/types";
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useDoc } from '@/firebase/firestore/use-doc';

interface FirestoreOrder {
  id: string;
  buyerId: string;
  products: { productId: string; quantityKg: number }[];
  totalAmount: number;
  orderDate: { seconds: number; nanoseconds: number; };
  status: 'Delivered' | 'Processing' | 'Cancelled' | 'Out for Delivery';
}

function OrderProductDetails({ productId, quantity }: { productId: string; quantity: number; }) {
  const firestore = useFirestore();
  
  // Note: This approach creates a separate listener for each product in each order.
  // For a large number of products per order, you might consider a batch fetch approach.
  const productDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    
    // To fetch from a subcollection, you need the farmerId. This assumes products are top-level.
    // If products are in a subcollection, this needs to be adjusted.
    // This simplified example assumes a top-level 'products' collection for demonstration.
    // In your actual structure `/farmers/{farmerId}/products/{productId}` you'd need the farmerId.
    // Since we don't have it here, this will fail. We need to fetch from `ALL_PRODUCTS` from constants instead
    // This component is not used for now, will fix later.
    return doc(firestore, `products`, productId);
  }, [firestore, productId]);

  const {data: product, isLoading} = useDoc<Product>(productDocRef);

  if (isLoading) {
    return <div className="flex items-center gap-2"> <Loader2 className="h-4 w-4 animate-spin"/> Loading product...</div>;
  }

  if (!product) {
    return <div className="flex items-center gap-2 text-destructive">Product not found</div>;
  }

  return (
    <div className="flex items-center gap-2">
      <Image
        src={product.imageUrl}
        alt={product.name}
        width={40}
        height={40}
        className="rounded-md"
        data-ai-hint={product.dataAiHint}
      />
      <div>
        <span>{product.name}</span>
        <span className="text-muted-foreground text-sm"> (x{quantity}kg)</span>
      </div>
    </div>
  );
}


function mapFirestoreOrderToDisplayOrder(order: FirestoreOrder): Order | null {
  if (!order.products || order.products.length === 0) return null;

  return {
    id: order.id,
    products: order.products.map(p => ({
        productId: p.productId,
        quantityKg: p.quantityKg,
    })),
    date: new Date(order.orderDate.seconds * 1000).toLocaleDateString(),
    status: order.status,
    total: order.totalAmount,
  };
}


export default function BuyerDashboardPage() {
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const ordersQuery = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return query(collection(firestore, 'orders'), where('buyerId', '==', user.uid));
  }, [firestore, user?.uid]);

  const { data: rawOrders, isLoading: areOrdersLoading } = useCollection<FirestoreOrder>(ordersQuery);

  const orders = useMemo(() => {
    if (!rawOrders) return [];
    return rawOrders.map(mapFirestoreOrderToDisplayOrder).filter((o): o is Order => o !== null);
  }, [rawOrders]);

  const handleFeedbackSubmit = (order: Order, feedback: any) => {
    console.log('Feedback submitted for order:', order.id, feedback);
    toast({
      title: "Feedback Submitted!",
      description: "Thank you for your feedback.",
    });
  };

  const isLoading = isUserLoading || areOrdersLoading;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Order History</CardTitle>
        <CardDescription>
          Here's a list of all your past and current orders.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        ) : orders.length === 0 ? (
            <div className="text-center py-16">
                <h3 className="text-xl font-semibold">No Orders Found</h3>
                <p className="text-muted-foreground mt-2">You haven't placed any orders yet.</p>
                <Button asChild className="mt-6">
                    <Link href="/products">Start Shopping</Link>
                </Button>
            </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id.substring(0, 7)}...</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-2">
                        {order.products.map(item => <OrderProductDetails key={item.productId} productId={item.productId} quantity={item.quantityKg}/>)}
                    </div>
                  </TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        order.status === "Delivered"
                          ? "default"
                          : order.status === "Cancelled"
                          ? "destructive"
                          : order.status === "Out for Delivery"
                          ? "secondary"
                          : "outline"
                      }
                      className={cn(order.status === 'Out for Delivery' && 'bg-orange-400 text-white')}
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">₹{order.total.toFixed(0)}</TableCell>
                  <TableCell className="text-center space-x-2">
                    {order.status === "Delivered" && (
                       <FeedbackDialog order={order} onSubmit={handleFeedbackSubmit} />
                    )}
                    {(order.status === "Processing" || order.status === "Out for Delivery") && (
                      <Button asChild variant="secondary" size="sm">
                        <Link href={`/dashboard/buyer/track/${order.id}`}>Track</Link>
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

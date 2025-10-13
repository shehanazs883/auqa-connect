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
import { collection, query, where } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { ALL_PRODUCTS } from '@/lib/constants';

interface FirestoreOrder {
  id: string;
  buyerId: string;
  products: { productId: string; quantityKg: number }[];
  totalAmount: number;
  orderDate: { seconds: number; nanoseconds: number; } | null;
  status: 'Delivered' | 'Processing' | 'Cancelled' | 'Out for Delivery';
}

function mapFirestoreOrderToDisplayOrder(order: FirestoreOrder): Order | null {
  // For now, we assume one product per order for display, as in the original design.
  const mainProductInfo = order.products[0];
  if (!mainProductInfo) return null;

  const product = ALL_PRODUCTS.find(p => p.id === mainProductInfo.productId);
  if (!product) return null;

  return {
    id: order.id,
    product: {
      id: product.id,
      name: product.name,
      imageUrl: product.imageUrl,
      type: product.type,
      dataAiHint: product.dataAiHint,
    },
    date: order.orderDate ? new Date(order.orderDate.seconds * 1000).toLocaleDateString() : 'Pending...',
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
                <TableHead>Product</TableHead>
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
                    <div className="flex items-center gap-2">
                      <Image
                        src={order.product.imageUrl}
                        alt={order.product.name}
                        width={40}
                        height={40}
                        className="rounded-md"
                        data-ai-hint={order.product.dataAiHint}
                      />
                      <span>{order.product.name}</span>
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

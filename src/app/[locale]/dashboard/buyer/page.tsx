'use client';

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
import { BUYER_ORDERS } from "@/lib/constants";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FeedbackDialog } from "@/components/feedback/FeedbackDialog";
import type { Order } from "@/lib/types";

export default function BuyerDashboardPage() {
  const { toast } = useToast();

  const handleFeedbackSubmit = (order: Order, feedback: any) => {
    console.log('Feedback submitted for order:', order.id, feedback);
    toast({
      title: "Feedback Submitted!",
      description: "Thank you for your feedback.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Order History</CardTitle>
        <CardDescription>
          Here's a list of all your past and current orders.
        </CardDescription>
      </CardHeader>
      <CardContent>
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
            {BUYER_ORDERS.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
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
      </CardContent>
    </Card>
  );
}

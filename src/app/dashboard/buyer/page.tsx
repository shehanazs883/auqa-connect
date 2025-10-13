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

export default function BuyerDashboardPage() {
  const { toast } = useToast();

  const handleFeedbackClick = () => {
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
              <TableHead className="text-right">Actions</TableHead>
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
                        : "secondary"
                    }
                  >
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">₹{order.total.toFixed(0)}</TableCell>
                <TableCell className="text-right">
                  {order.status === "Delivered" && (
                    <Button variant="outline" size="sm" onClick={handleFeedbackClick}>
                      Leave Feedback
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

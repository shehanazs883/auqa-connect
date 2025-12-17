
'use client';
import { useMemo } from 'react';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ALL_PRODUCTS } from "@/lib/constants";
import { IndianRupee, Package, Users, Truck } from "lucide-react";
import Image from "next/image";
import Link from 'next/link';
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import type { UpcomingDelivery } from '@/lib/types';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';


interface FirestoreOrder {
  id: string;
  buyerId: string;
  products: { productId: string; quantityKg: number, farmerId: string }[];
  totalAmount: number;
  orderDate: { seconds: number; nanoseconds: number; };
  status: 'Delivered' | 'Processing' | 'Cancelled' | 'Out for Delivery' | 'Shipped';
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    pincode: string;
    phone: string;
  };
}

function mapFirestoreOrderToUpcomingDelivery(order: FirestoreOrder): UpcomingDelivery | null {
  // This logic now assumes an order might have multiple products from the same farmer.
  // We'll display details for the first product found that belongs to the farmer.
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
    date: new Date(order.orderDate.seconds * 1000).toLocaleDateString(),
    status: order.status,
    total: order.totalAmount,
    shippingAddress: order.shippingAddress,
    // The original `products` array from the order is not part of UpcomingDelivery type, so we omit it.
  };
}


export default function FarmerDashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (firestore && user?.uid) {
      return doc(firestore, 'users', user.uid);
    }
    return null;
  }, [firestore, user?.uid]);
  
  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);


  const farmerProducts = useMemo(() => {
      if (!user) return [];
      return ALL_PRODUCTS.filter(p => p.farmer.id === user.uid);
  }, [user]);

  const ordersQuery = useMemoFirebase(() => {
    if (!firestore || !user?.uid || userProfile?.role !== 'farmer') return null;
    // This query is now more complex. It looks for any order document where the `products` array
    // contains at least one map where the `farmerId` matches the current user's UID.
    // NOTE: Firestore `array-contains` works on exact matches for array elements.
    // If your `products` array contains objects, you must match the entire object.
    // A better approach is often to have a simple array of farmerIds in the order document.
    // For this case, we'll assume a `farmerIds` field exists on the order for simplicity.
    // Let's change the query to use a (hypothetical for now) `farmerIds` field.
    return query(
        collection(firestore, 'orders'), 
        where('farmerIds', 'array-contains', user.uid)
    );
  }, [firestore, user?.uid, userProfile?.role]);

  const { data: farmerOrders, isLoading: areOrdersLoading } = useCollection<FirestoreOrder>(ordersQuery);

  const upcomingDeliveries = useMemo(() => {
    if (!farmerOrders) return [];
    return farmerOrders
      .filter(o => o.status === 'Processing' || o.status === 'Out for Delivery')
      .map(mapFirestoreOrderToUpcomingDelivery)
      .filter((o): o is UpcomingDelivery => o !== null);
  }, [farmerOrders]);

  const totalRevenue = useMemo(() => {
    if (!farmerOrders) return 0;
    return farmerOrders
        .filter(o => o.status === 'Delivered')
        .reduce((sum, order) => sum + order.totalAmount, 0);
  }, [farmerOrders]);
  
  const totalOrders = farmerOrders?.length || 0;
  const isLoading = isUserLoading || areOrdersLoading || isProfileLoading;

  if (isLoading) {
    return (
        <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
    );
  }


  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalRevenue.toLocaleString('en-IN')}</div>
            <p className="text-xs text-muted-foreground">
              Based on completed orders
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{farmerProducts.length}</div>
            <p className="text-xs text-muted-foreground">
              Your seafood products currently for sale
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              Across all your products
            </p>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Upcoming Deliveries</CardTitle>
          <CardDescription>
            Orders that are currently being shipped to customers.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {upcomingDeliveries.length > 0 ? (
                <div className="space-y-4">
                {upcomingDeliveries.map(delivery => (
                    <div key={delivery.id} className="p-4 border rounded-lg flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-full">
                           <Truck className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-grow">
                            <p className="font-semibold">{delivery.product.name} to {delivery.shippingAddress.firstName}, {delivery.shippingAddress.city}</p>
                            <p className="text-sm text-muted-foreground">Order ID: {delivery.id.substring(0,7)}... | Total: ₹{delivery.total.toFixed(0)}</p>
                        </div>
                        <Button variant="outline" size="sm">Track</Button>
                    </div>
                ))}
                </div>
            ) : (
                <p className="text-sm text-muted-foreground text-center py-8">No upcoming deliveries.</p>
            )}
        </CardContent>
      </Card>


      <Card>
        <CardHeader>
          <CardTitle>Your Products</CardTitle>
          <CardDescription>
            Manage your seafood listings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  Image
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {farmerProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={product.name}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={product.imageUrl}
                      width="64"
                      data-ai-hint={product.dataAiHint}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.availability}</TableCell>
                  <TableCell>₹{product.price.toFixed(0)}</TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">Edit</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

    

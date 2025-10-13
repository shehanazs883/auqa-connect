"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LayoutGrid,
  ShoppingBag,
  PlusCircle,
  Package,
  LogOut,
  User,
  ListOrdered,
  Sparkles,
} from "lucide-react";
import { useLocale } from "next-intl";

const farmerNav = [
  { href: "/dashboard/farmer", label: "Dashboard", icon: LayoutGrid },
  { href: "/dashboard/farmer/add-product", label: "Add Product", icon: PlusCircle },
  { href: "/dashboard/farmer/orders", label: "Orders", icon: ListOrdered },
  { href: "/dashboard/farmer/price-suggestion", label: "AI Price Tool", icon: Sparkles },
];

const buyerNav = [
  { href: "/dashboard/buyer", label: "My Orders", icon: ListOrdered },
  { href: "/dashboard/buyer/profile", label: "Profile", icon: User },
];

export function DashboardNav() {
  const pathname = usePathname();
  // Remove locale from pathname
  const locale = useLocale();
  const pathWithoutLocale = pathname.replace(`/${locale}`, '');
  const isFarmer = pathWithoutLocale.includes("/farmer");

  const navItems = isFarmer ? farmerNav : buyerNav;

  const NavLink = ({ href, label, icon: Icon }: (typeof navItems)[0]) => (
    <Link href={href}>
      <Button
        variant={pathWithoutLocale.endsWith(href) ? "default" : "ghost"}
        className="w-full justify-start"
      >
        <Icon className="mr-2 h-4 w-4" />
        {label}
      </Button>
    </Link>
  );

  return (
    <Card className="sticky top-20">
      <CardContent className="p-4">
        <div className="flex flex-col space-y-2">
            <p className="px-4 py-2 text-sm font-semibold text-muted-foreground">{isFarmer ? 'Farmer Menu' : 'Buyer Menu'}</p>
            {navItems.map((item) => (
                <NavLink key={item.href} {...item} />
            ))}
        </div>
        <div className="mt-4 border-t pt-4">
             <Link href="/">
                <Button variant="outline" className="w-full justify-start">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </Link>
        </div>
      </CardContent>
    </Card>
  );
}

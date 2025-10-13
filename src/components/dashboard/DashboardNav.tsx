"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LayoutGrid,
  PlusCircle,
  LogOut,
  User,
  ListOrdered,
  Sparkles,
} from "lucide-react";
import { useLocale } from "next-intl";
import type { UserRole } from "@/lib/types";

const navConfig = {
  farmer: [
    { href: "/dashboard/farmer", label: "Dashboard", icon: LayoutGrid },
    { href: "/dashboard/farmer/add-product", label: "Add Product", icon: PlusCircle },
    { href: "/dashboard/farmer/orders", label: "Orders", icon: ListOrdered },
    { href: "/dashboard/farmer/price-suggestion", label: "AI Price Tool", icon: Sparkles },
    { href: "/dashboard/buyer/profile", label: "Profile", icon: User },
  ],
  buyer: [
    { href: "/dashboard/buyer", label: "My Orders", icon: ListOrdered },
    { href: "/dashboard/buyer/profile", label: "Profile", icon: User },
  ],
};


export function DashboardNav({ role }: { role?: UserRole }) {
  const pathname = usePathname();
  const locale = useLocale();
  const pathWithoutLocale = pathname.replace(`/${locale}`, '');
  
  // Default to buyer if role is not yet defined
  const navItems = role ? navConfig[role] : navConfig.buyer;
  const menuTitle = role === 'farmer' ? 'Farmer Menu' : 'Buyer Menu';

  const NavLink = ({ href, label, icon: Icon }: (typeof navItems)[0]) => {
    // Exact match for dashboard pages, prefix match otherwise
    const isActive = href.includes('/profile') 
      ? pathWithoutLocale === href 
      : pathWithoutLocale.startsWith(href) && (pathWithoutLocale === href || href === '/dashboard/farmer');
    
    return (
      <Link href={href}>
        <Button
          variant={isActive ? "default" : "ghost"}
          className="w-full justify-start"
        >
          <Icon className="mr-2 h-4 w-4" />
          {label}
        </Button>
      </Link>
    )
  };

  return (
    <Card className="sticky top-20">
      <CardContent className="p-4">
        <div className="flex flex-col space-y-2">
            <p className="px-4 py-2 text-sm font-semibold text-muted-foreground">{menuTitle}</p>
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

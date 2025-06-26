"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export function ProductFilters() {
  const [priceRange, setPriceRange] = useState([100, 1500]);

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Filter Products</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search seafood..." className="pl-10" />
        </div>

        <div>
          <Label className="font-semibold">Category</Label>
          <div className="space-y-2 mt-2">
            <div className="flex items-center space-x-2">
              <Checkbox id="fish" />
              <Label htmlFor="fish">Fish</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="prawn" />
              <Label htmlFor="prawn">Prawns & Shrimp</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="crab" />
              <Label htmlFor="crab">Crabs</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="dry-seafood" />
              <Label htmlFor="dry-seafood">Dry Seafood</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="pickle" />
              <Label htmlFor="pickle">Pickles</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="ready-to-fry" />
              <Label htmlFor="ready-to-fry">Ready to Fry</Label>
            </div>
             <div className="flex items-center space-x-2">
              <Checkbox id="ready-to-eat" />
              <Label htmlFor="ready-to-eat">Ready to Eat</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="other" />
              <Label htmlFor="other">Other</Label>
            </div>
          </div>
        </div>

        <div>
            <Label className="font-semibold">Price Range</Label>
            <Slider
                defaultValue={[100, 1500]}
                max={2500}
                step={50}
                onValueChange={setPriceRange}
                className="mt-4"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>₹{priceRange[0]}</span>
                <span>₹{priceRange[1]}</span>
            </div>
        </div>

        <div>
          <Label htmlFor="location" className="font-semibold">Location</Label>
          <Input id="location" placeholder="e.g. Mangalore" className="mt-2" />
        </div>

        <Button className="w-full">Apply Filters</Button>
      </CardContent>
    </Card>
  );
}

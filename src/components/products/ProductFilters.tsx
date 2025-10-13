"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';

const CATEGORIES = [
    { id: "Fish", label: "Fish" },
    { id: "Prawn", label: "Prawns & Shrimp" },
    { id: "Crab", label: "Crabs" },
    { id: "Dry Seafood", label: "Dry Seafood" },
    { id: "Pickle", label: "Pickles" },
    { id: "Ready to Fry", label: "Ready to Fry" },
    { id: "Ready to Eat", label: "Ready to Eat" },
    { id: "Other", label: "Other" },
];

export function ProductFilters({ onFilterChange }: { onFilterChange: (filters: any) => void }) {
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 2500]);
  const [location, setLocation] = useState('');

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };
  
  const applyFilters = () => {
    onFilterChange({
      search,
      categories: selectedCategories,
      priceRange,
      location,
    });
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedCategories([]);
    setPriceRange([0, 2500]);
    setLocation('');
    onFilterChange({
      search: '',
      categories: [],
      priceRange: [0, 2500],
      location: '',
    });
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      applyFilters();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, selectedCategories, priceRange, location]);


  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Filter Products</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search seafood..." 
            className="pl-10" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div>
          <Label className="font-semibold">Category</Label>
          <div className="space-y-2 mt-2">
            {CATEGORIES.map(category => (
                 <div key={category.id} className="flex items-center space-x-2">
                    <Checkbox 
                        id={category.id} 
                        checked={selectedCategories.includes(category.id)}
                        onCheckedChange={() => handleCategoryChange(category.id)}
                    />
                    <Label htmlFor={category.id} className="font-normal">{category.label}</Label>
                </div>
            ))}
          </div>
        </div>

        <div>
            <Label className="font-semibold">Price Range (₹)</Label>
            <Slider
                value={priceRange}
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
          <Input 
            id="location" 
            placeholder="e.g. Mangalore" 
            className="mt-2"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        
        <div className="flex flex-col space-y-2">
            <Button onClick={applyFilters}>Apply Filters</Button>
            <Button variant="ghost" onClick={clearFilters} className="flex items-center gap-2">
                <X size={16}/>
                Clear Filters
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}

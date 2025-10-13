"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function ProductFilters({ onFilterChange }: { onFilterChange: (filters: any) => void }) {
  const t = useTranslations('ProductFilters');

  const CATEGORIES = [
    { id: "Fish", label: t('categories.Fish') },
    { id: "Prawn", label: t('categories.Prawn') },
    { id: "Crab", label: t('categories.Crab') },
    { id: "Dry Seafood", label: t('categories.DrySeafood') },
    { id: "Pickle", label: t('categories.Pickle') },
    { id: "Ready to Fry", label: t('categories.ReadyToFry') },
    { id: "Ready to Eat", label: t('categories.ReadyToEat') },
    { id: "Other", label: t('categories.Other') },
  ];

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
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder={t('searchPlaceholder')} 
            className="pl-10" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div>
          <Label className="font-semibold">{t('categoryLabel')}</Label>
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
            <Label className="font-semibold">{t('priceRangeLabel')}</Label>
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
          <Label htmlFor="location" className="font-semibold">{t('locationLabel')}</Label>
          <Input 
            id="location" 
            placeholder={t('locationPlaceholder')} 
            className="mt-2"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        
        <div className="flex flex-col space-y-2">
            <Button onClick={applyFilters}>{t('applyButton')}</Button>
            <Button variant="ghost" onClick={clearFilters} className="flex items-center gap-2">
                <X size={16}/>
                {t('clearButton')}
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}

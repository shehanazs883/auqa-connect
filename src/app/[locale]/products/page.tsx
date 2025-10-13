'use client';

import { useState, useMemo } from 'react';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFilters } from '@/components/products/ProductFilters';
import { ALL_PRODUCTS } from '@/lib/constants';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import type { Product } from '@/lib/types';
import {useTranslations} from 'next-intl';

const PRODUCTS_PER_PAGE = 8;

const CATEGORY_MAP: Record<string, Product['type'][]> = {
  FreshSeafood: ['Fish', 'Prawn', 'Crab'],
  ProcessedAndReady: ['Dry Seafood', 'Pickle', 'Ready to Fry', 'Ready to Eat'],
  Other: ['Other'],
};


export default function ProductsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    search: '',
    categories: [] as string[],
    priceRange: [0, 2500],
    location: '',
  });

  const t = useTranslations('ProductsPage');

  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((product: Product) => {
      const searchMatch =
        filters.search === '' ||
        product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.farmer.name.toLowerCase().includes(filters.search.toLowerCase());

      const categoryMatch =
        filters.categories.length === 0 ||
        filters.categories.some(cat => CATEGORY_MAP[cat]?.includes(product.type));

      const priceMatch =
        product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1];

      const locationMatch = 
        filters.location === '' ||
        product.farmer.location.toLowerCase().includes(filters.location.toLowerCase());

      return searchMatch && categoryMatch && priceMatch && locationMatch;
    });
  }, [filters]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const handlePreviousPage = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePageClick = (e: React.MouseEvent<HTMLAnchorElement>, page: number) => {
    e.preventDefault();
    setCurrentPage(page);
  };

  const handleFilterChange = (newFilters: any) => {
    setCurrentPage(1);
    setFilters(newFilters);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline">{t('title')}</h1>
        <p className="text-muted-foreground mt-2">{t('subtitle')}</p>
      </div>
      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <ProductFilters onFilterChange={handleFilterChange} />
        </div>
        <div className="lg:col-span-3">
          {paginatedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 min-h-[800px]">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              {totalPages > 1 && (
                <div className="mt-8 flex justify-center">
                   <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          href="#"
                          onClick={handlePreviousPage}
                          className={currentPage === 1 ? 'pointer-events-none opacity-50' : undefined}
                        />
                      </PaginationItem>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                         <PaginationItem key={page}>
                          <PaginationLink
                            href="#"
                            onClick={(e) => handlePageClick(e, page)}
                            isActive={currentPage === page}
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      <PaginationItem>
                        <PaginationNext
                          href="#"
                          onClick={handleNextPage}
                          className={currentPage === totalPages ? 'pointer-events-none opacity-50' : undefined}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[500px] text-center bg-card p-8 rounded-lg">
                <h3 className="text-2xl font-semibold">{t('noProductsTitle')}</h3>
                <p className="text-muted-foreground mt-2">{t('noProductsSubtitle')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

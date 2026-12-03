import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '@/features/products/hooks/useProducts';
import { getCategories } from '@/features/categories/categoryService';
import type { CategoryResponseDto } from '@/features/categories/types/category.types';
import { Card, Button } from '@/shared/components/ui';
import { Loading, ErrorState, EmptyState } from '@/shared/components/feedback';
import { ProductFilters } from '../components/ProductFilters';
import { ProductList } from '../components/ProductList';
import type { ProductView } from '../components/ProductList';
import { ProductPagination } from '../components/ProductPagination';

export function ProductsPage() {
    const [searchParams] = useSearchParams();
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    const { products, loading, error, filter, setFilter, totalCount, totalPages } = useProducts({
        categoryId: categoryParam ? Number(categoryParam) : null,
        searchTerm: searchParam ?? '',
    });

    const [view, setView] = useState<ProductView>('grid');
    const [categories, setCategories] = useState<CategoryResponseDto[]>([]);

    // Categories power the "filter by category" select.
    useEffect(() => {
        let cancelled = false;

        getCategories()
            .then((result) => {
                if (!cancelled) setCategories(result);
            })
            .catch(() => {
                // The filter still works without the list, so this is not fatal.
            });

        return () => {
            cancelled = true;
        };
    }, []);

    // Keep the filter in sync with the ?category= / ?search= query parameters so
    // the category pages can link straight into a filtered product list.
    useEffect(() => {
        setFilter((prev) => {
            const nextCategoryId = categoryParam ? Number(categoryParam) : null;
            const nextSearchTerm = searchParam ?? '';

            if (prev.categoryId === nextCategoryId && prev.searchTerm === nextSearchTerm) {
                return prev;
            }

            return {
                ...prev,
                categoryId: nextCategoryId,
                searchTerm: nextSearchTerm,
                pageNumber: 1,
            };
        });
    }, [categoryParam, searchParam]);

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-8">
                <ProductFilters filter={filter} categories={categories} onChange={setFilter} />

                <Card className="w-full md:w-3/4 p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-headline-small font-bold text-on-surface">Products</h3>
                        <div className="flex gap-2">
                            <Button
                                variant={view === 'grid' ? 'primary' : 'outline'}
                                size="sm"
                                onClick={() => setView('grid')}
                            >
                                Grid
                            </Button>
                            <Button
                                variant={view === 'list' ? 'primary' : 'outline'}
                                size="sm"
                                onClick={() => setView('list')}
                            >
                                List
                            </Button>
                        </div>
                    </div>

                    {loading && !products.length && (
                        <Loading label="Loading products..." className="py-12" />
                    )}

                    {error && <ErrorState className="mb-4">{error}</ErrorState>}

                    {products.length > 0 ? (
                        <ProductList products={products} view={view} />
                    ) : (
                        !loading && (
                            <EmptyState title="No products found">
                                Try adjusting your filters.
                            </EmptyState>
                        )
                    )}

                    {products.length > 0 && (
                        <ProductPagination
                            shown={products.length}
                            totalCount={totalCount}
                            pageNumber={filter.pageNumber}
                            totalPages={totalPages}
                            onChange={(page) => setFilter({ pageNumber: page })}
                        />
                    )}
                </Card>
            </div>
        </div>
    );
}

export default ProductsPage;

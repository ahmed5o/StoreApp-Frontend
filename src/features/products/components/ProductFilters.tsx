import { Card, Input, Select, Button } from "@/shared/components/ui";
import type { ProductFilterState } from "@/features/products/hooks/useProducts";
import type { CategoryResponseDto } from "@/features/categories/types/category.types";

export interface ProductFiltersProps {
  filter: ProductFilterState;
  categories: CategoryResponseDto[];
  onChange: (updates: Partial<ProductFilterState>) => void;
}

export function ProductFilters({
  filter,
  categories,
  onChange,
}: ProductFiltersProps) {
  return (
    <Card className="w-full md:w-1/4 p-6">
      <h3 className="text-title-large font-bold text-on-surface mb-4">
        Filters
      </h3>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <Input
          label="Search"
          placeholder="Search products..."
          value={filter.searchTerm}
          onChange={(e) => onChange({ searchTerm: e.target.value, pageNumber: 1 })}
        />

        <Select
          label="Category"
          value={filter.categoryId ?? ""}
          onChange={(e) =>
            onChange({
              categoryId: e.target.value ? parseInt(e.target.value) : null,
              pageNumber: 1,
            })
          }
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </Select>

        <div>
          <span className="block text-label-medium text-on-surface-variant mb-1.5">
            Price Range
          </span>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={filter.minPrice}
              onChange={(e) =>
                onChange({
                  minPrice: e.target.value ? parseFloat(e.target.value) : 0,
                  pageNumber: 1,
                })
              }
            />
            <Input
              type="number"
              placeholder="Max"
              value={filter.maxPrice}
              onChange={(e) =>
                onChange({
                  maxPrice: e.target.value ? parseFloat(e.target.value) : 10000,
                  pageNumber: 1,
                })
              }
            />
          </div>
        </div>

        <label className="flex items-center gap-2 text-label-medium text-on-surface-variant">
          <input
            type="checkbox"
            checked={filter.inStock}
            onChange={(e) => onChange({ inStock: e.target.checked, pageNumber: 1 })}
            className="h-4 w-4 rounded text-primary-600 focus:ring-primary-500"
          />
          In Stock Only
        </label>

        <Select
          label="Sort By"
          value={filter.sortBy}
          onChange={(e) => onChange({ sortBy: e.target.value, pageNumber: 1 })}
        >
          <option value="name">Name (A-Z)</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </Select>

        <Button variant="primary" size="md" type="submit" fullWidth>
          Apply Filters
        </Button>
      </form>
    </Card>
  );
}
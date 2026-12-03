import type { ProductResponseDto } from "@/features/products/types/product.types";
import { ProductCard } from "./ProductCard";

export type ProductView = "grid" | "list";

export interface ProductListProps {
  products: ProductResponseDto[];
  view: ProductView;
}

export function ProductList({ products, view }: ProductListProps) {
  if (view === "list") {
    return (
      <div className="grid grid-cols-1 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
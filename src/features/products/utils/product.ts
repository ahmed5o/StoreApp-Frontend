import type { ProductResponseDto } from "@/features/products/types/product.types";

/** Returns the primary image URL, falling back to the first image. */
export function getPrimaryImage(
  product: ProductResponseDto,
): string | undefined {
  return (
    product.images?.find((img) => img.isPrimary)?.imageUrl ??
    product.images?.[0]?.imageUrl
  );
}

export interface ProductPriceInfo {
  hasDiscount: boolean;
  effectivePrice: number;
  originalPrice: number;
}

/** Computes the effective (discounted) price and whether a discount applies. */
export function getPriceInfo(product: ProductResponseDto): ProductPriceInfo {
  const hasDiscount =
    product.discountPrice != null && product.discountPrice < product.price;
  return {
    hasDiscount,
    effectivePrice: hasDiscount ? product.discountPrice! : product.price,
    originalPrice: product.price,
  };
}
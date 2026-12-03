import { useState } from "react";
import { Link } from "react-router-dom";
import type { ProductResponseDto } from "@/features/products/types/product.types";
import { useAuth } from "@/features/auth/useAuth";
import { addToCart } from "@/features/cart/cartService";
import { Card, Button, Badge } from "@/shared/components/ui";
import { PLACEHOLDER_IMAGE } from "@/shared/lib/constants";
import { formatCurrency } from "@/shared/lib/format";
import { getPrimaryImage, getPriceInfo } from "@/features/products/utils/product";

interface ProductCardProps {
  product: ProductResponseDto;
  className?: string;
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const { isAuthenticated, token } = useAuth();
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const imageUrl = getPrimaryImage(product) ?? PLACEHOLDER_IMAGE;
  const { hasDiscount, effectivePrice, originalPrice } = getPriceInfo(product);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      setMessage({ type: "error", text: "Please sign in to add items to cart" });
      return;
    }

    setAdding(true);
    setMessage(null);
    try {
      await addToCart({ productId: product.id, quantity: 1 }, token ?? undefined);
      setMessage({ type: "success", text: `Added ${product.name} to cart` });
    } catch (error) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Failed to add to cart",
      });
    } finally {
      setAdding(false);
    }
  };

  return (
    <Card className={`group overflow-hidden ${className}`}>
      <div className="aspect-[16/9] w-full overflow-hidden bg-surface-container">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <Link to={`/products/${product.id}`} className="block">
          <h3 className="text-title-large font-medium text-on-surface mb-2 line-clamp-1 transition-colors group-hover:text-primary-600">
            {product.name}
          </h3>
        </Link>

        <p className="text-body-small text-outline-variant line-clamp-2 mb-4">
          {product.description ?? "No description available"}
        </p>

        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-headline-small font-bold text-on-surface">
              {formatCurrency(effectivePrice)}
            </span>
            {hasDiscount && (
              <span className="text-body-small line-through text-outline">
                {formatCurrency(originalPrice)}
              </span>
            )}
          </div>
          {product.stockQuantity > 0 ? (
            <Badge variant="success">In stock</Badge>
          ) : (
            <Badge variant="error">Out of stock</Badge>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={handleAddToCart}
          disabled={!isAuthenticated}
          loading={adding}
        >
          Add to Cart
        </Button>

        {message && (
          <p
            className={`mt-3 text-body-small ${
              message.type === "success" ? "text-primary-600" : "text-error-600"
            }`}
          >
            {message.text}{" "}
            {message.type === "success" && (
              <Link to="/cart" className="underline">
                View cart
              </Link>
            )}
          </p>
        )}

        {!isAuthenticated && (
          <p className="mt-3 text-body-small text-outline-variant">
            <Link to="/login" className="underline">
              Sign in
            </Link>{" "}
            to add this product to your cart.
          </p>
        )}
      </div>
    </Card>
  );
}
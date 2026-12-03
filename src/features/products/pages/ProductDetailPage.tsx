import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { ProductResponseDto } from '@/features/products/types/product.types';
import { useAuth } from '@/features/auth/useAuth';
import { getProductById } from '@/features/products/services/productService';
import { addToCart } from '@/features/cart/cartService';
import { Card, Button, Badge } from '@/shared/components/ui';
import { Loading, StateMessage } from '@/shared/components/feedback';
import { PLACEHOLDER_IMAGE } from '@/shared/lib/constants';
import { formatCurrency } from '@/shared/lib/format';
import { getPrimaryImage, getPriceInfo } from '../utils/product';

export function ProductDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { isAuthenticated, token } = useAuth();

    const [product, setProduct] = useState<ProductResponseDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [adding, setAdding] = useState(false);
    const [message, setMessage] = useState<{
        type: 'success' | 'error';
        text: string;
    } | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function loadProduct() {
            if (!id) {
                setError('Product ID not provided');
                setLoading(false);
                return;
            }

            try {
                const result = await getProductById(Number(id));
                if (!cancelled) {
                    setProduct(result);
                    setError(null);
                }
            } catch (e) {
                if (!cancelled) {
                    setError(e instanceof Error ? e.message : 'Failed to load product');
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        loadProduct();

        return () => {
            cancelled = true;
        };
    }, [id]);

    async function handleAddToCart() {
        if (!isAuthenticated) {
            setMessage({ type: 'error', text: 'Please sign in to add items to cart' });
            return;
        }
        if (!product) return;

        setAdding(true);
        setMessage(null);
        try {
            await addToCart({ productId: product.id, quantity: 1 }, token ?? undefined);
            setMessage({ type: 'success', text: `Added ${product.name} to cart` });
        } catch (e) {
            setMessage({
                type: 'error',
                text: e instanceof Error ? e.message : 'Failed to add to cart',
            });
        } finally {
            setAdding(false);
        }
    }

    if (loading) {
        return <Loading label="Loading product..." className="py-16" />;
    }

    if (error || !product) {
        return (
            <div className="space-y-4">
                <h1 className="text-headline-large font-bold text-on-surface">Product Detail</h1>
                <StateMessage variant="error">{error ?? 'Product not found'}</StateMessage>
                <Link to="/products" className="text-body-medium text-primary-600 hover:underline">
                    Back to products
                </Link>
            </div>
        );
    }

    const imageUrl = getPrimaryImage(product) ?? PLACEHOLDER_IMAGE;
    const { hasDiscount, effectivePrice, originalPrice } = getPriceInfo(product);

    return (
        <div className="space-y-6">
            <h1 className="text-headline-large font-bold text-on-surface">{product.name}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="h-full flex items-center justify-center overflow-hidden">
                    <img
                        src={imageUrl}
                        alt={product.name}
                        className="w-full h-64 md:h-80 object-cover"
                    />
                </Card>

                <Card className="h-full p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <h2 className="text-headline-small font-bold text-on-surface">
                            {product.categoryName}
                        </h2>
                        {product.stockQuantity > 0 ? (
                            <Badge variant="success">In stock</Badge>
                        ) : (
                            <Badge variant="error">Out of stock</Badge>
                        )}
                    </div>

                    <p className="text-body-medium text-outline-variant mb-4">
                        {product.description ?? 'No description available'}
                    </p>

                    <div className="mb-4 flex items-baseline gap-3">
                        <span className="text-headline-small font-bold text-on-surface">
                            {formatCurrency(effectivePrice)}
                        </span>
                        {hasDiscount && (
                            <span className="text-body-medium line-through text-outline">
                                {formatCurrency(originalPrice)}
                            </span>
                        )}
                    </div>

                    <dl className="space-y-1 text-body-small text-outline-variant">
                        <div className="flex gap-1">
                            <dt className="font-medium text-on-surface">SKU:</dt>
                            <dd>{product.sku}</dd>
                        </div>
                        <div className="flex gap-1">
                            <dt className="font-medium text-on-surface">Stock:</dt>
                            <dd>{product.stockQuantity}</dd>
                        </div>
                    </dl>

                    <Button
                        variant="primary"
                        size="lg"
                        fullWidth
                        className="mt-6"
                        onClick={handleAddToCart}
                        disabled={!isAuthenticated || adding}
                        loading={adding}
                    >
                        {isAuthenticated ? 'Add to Cart' : 'Sign in to Add'}
                    </Button>
                </Card>
            </div>

            {message && (
                <StateMessage variant={message.type === 'success' ? 'success' : 'error'}>
                    {message.text}{' '}
                    {message.type === 'success' && (
                        <Link to="/cart" className="underline">
                            View cart
                        </Link>
                    )}
                </StateMessage>
            )}
        </div>
    );
}

export default ProductDetailPage;

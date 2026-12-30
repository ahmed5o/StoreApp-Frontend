import type { RouteObject } from 'react-router-dom';
import { HomePage } from '@/features/home';
import { ProductsPage, ProductDetailPage } from '@/features/products';
import { CategoriesPage, CategoryProductsPage } from '@/features/categories';
import { CartPage } from '@/features/cart';
import { CheckoutPage } from '@/features/checkout';
import { OrdersPage, OrderDetailPage } from '@/features/orders';
import { ProfilePage } from '@/features/users';

export const customerRoutes: RouteObject[] = [
    { index: true, element: <HomePage /> },
    { path: 'products', element: <ProductsPage /> },
    { path: 'products/:id', element: <ProductDetailPage /> },
    { path: 'categories', element: <CategoriesPage /> },
    { path: 'categories/:id', element: <CategoryProductsPage /> },
    { path: 'cart', element: <CartPage /> },
    { path: 'checkout', element: <CheckoutPage /> },
    { path: 'orders', element: <OrdersPage /> },
    { path: 'orders/:id', element: <OrderDetailPage /> },
    { path: 'profile', element: <ProfilePage /> },
];
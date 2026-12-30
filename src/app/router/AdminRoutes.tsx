import type { RouteObject } from 'react-router-dom';
import {
    AdminAuditPage,
    AdminCategoriesPage,
    AdminDashboardPage,
    AdminDeliveriesPage,
    AdminProductsPage,
    AdminUsersPage,
} from '@/features/admin';
import { AdminOnlyRoute } from './RouteGuards';

export const adminRoutes: RouteObject[] = [
    {
        path: 'admin',
        element: <AdminOnlyRoute />,
        children: [
            { index: true, element: <AdminDashboardPage /> },
            { path: 'products', element: <AdminProductsPage /> },
            { path: 'categories', element: <AdminCategoriesPage /> },
            { path: 'users', element: <AdminUsersPage /> },
            { path: 'deliveries', element: <AdminDeliveriesPage /> },
            { path: 'audit', element: <AdminAuditPage /> },
        ],
    },
];
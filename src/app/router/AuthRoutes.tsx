import type { RouteObject } from 'react-router-dom';
import { LoginForm, RegisterForm } from '@/features/auth';
import { PublicRoute } from './RouteGuards';

const authPageClassName =
    'min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4';

export const authRoutes: RouteObject[] = [
    {
        path: 'login',
        element: (
            <PublicRoute>
                <div className={authPageClassName}>
                    <LoginForm />
                </div>
            </PublicRoute>
        ),
    },
    {
        path: 'register',
        element: (
            <PublicRoute>
                <div className={authPageClassName}>
                    <RegisterForm />
                </div>
            </PublicRoute>
        ),
    },
];
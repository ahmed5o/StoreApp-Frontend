import { createBrowserRouter } from 'react-router-dom';
import { AppProviders } from '@/app/providers/AppProviders';
import { RootLayout } from '@/shared/layout';
import NotFoundPage from '@/shared/ui/NotFoundPage';
import { adminRoutes } from './AdminRoutes';
import { authRoutes } from './AuthRoutes';
import { customerRoutes } from './CustomerRoutes';

const AppRouter = createBrowserRouter([
    {
        path: '/',
        element: (
            <AppProviders>
                <RootLayout />
            </AppProviders>
        ),
        children: [
            ...authRoutes,
            ...customerRoutes,
            ...adminRoutes,
            { path: '*', element: <NotFoundPage /> },
        ],
    },
]);

export default AppRouter;
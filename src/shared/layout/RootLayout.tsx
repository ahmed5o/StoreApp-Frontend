import { Footer } from './Footer';
import { Header } from './Header';
import { Outlet } from 'react-router-dom';

export function RootLayout() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
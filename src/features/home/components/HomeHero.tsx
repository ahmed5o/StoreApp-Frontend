import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '@/features/auth/useAuth';
import { Button } from '@/shared/components/ui';

export function HomeHero() {
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    return (
        <section className="relative isolate overflow-hidden rounded-3xl bg-surface-container px-6 py-16 sm:px-12 sm:py-24 lg:px-16">
            <div className="pointer-events-none absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-primary/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 size-80 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative max-w-3xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface px-4 py-2">
                    <Sparkles size={15} className="text-primary" />
                    <span className="text-label-medium text-on-surface">Welcome to StoreApp</span>
                </div>

                <h1 className="text-display-small sm:text-display-medium font-bold leading-tight tracking-tight text-on-surface">
                    Discover products.
                    <br />
                    <span className="text-primary">Shop with confidence.</span>
                </h1>

                <p className="mt-6 max-w-xl text-body-large leading-relaxed text-outline">
                    Find what you need, explore our collection, and enjoy a simple shopping
                    experience designed around you.
                </p>

                {isAuthenticated && user?.firstName && (
                    <p className="mt-4 text-title-medium font-medium text-on-surface">
                        Welcome back, {user.firstName}!
                    </p>
                )}

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <Button size="lg" onClick={() => navigate('/products')}>
                        Explore Products
                        <ArrowRight size={18} className="ml-2" />
                    </Button>

                    {!isAuthenticated ? (
                        <Button variant="outline" size="lg" onClick={() => navigate('/login')}>
                            Sign In
                        </Button>
                    ) : (
                        <Button variant="outline" size="lg" onClick={() => navigate('/orders')}>
                            My Orders
                        </Button>
                    )}
                </div>
            </div>

            <div className="mt-14 flex items-center gap-3 border-t border-outline-variant pt-6 sm:mt-16">
                <div className="flex -space-x-2">
                    <div className="size-9 rounded-full border-2 border-surface-container bg-primary/20" />
                    <div className="size-9 rounded-full border-2 border-surface-container bg-primary/30" />
                    <div className="size-9 rounded-full border-2 border-surface-container bg-primary/40" />
                </div>
                <p className="text-body-small text-outline">A smarter way to shop online.</p>
            </div>
        </section>
    );
}

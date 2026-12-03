import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/features/auth/useAuth";
import { Card, Button } from "@/shared/components/ui";

const FEATURES = [
  { title: "Products", desc: "Browse our extensive catalog of products.", to: "/products" },
  { title: "Cart", desc: "Add items to your cart and check out.", to: "/cart" },
  { title: "Orders", desc: "Track your orders and order history.", to: "/orders" },
] as const;

export function HomePage() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="space-y-10">
      <section className="rounded-xl bg-surface-container px-6 py-12 text-center sm:px-10 sm:py-16">
        <h1 className="text-display-small sm:text-headline-large font-bold text-on-surface">
          Welcome to StoreApp
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-body-large text-outline">
          {isAuthenticated
            ? `Hello, ${user?.firstName}! Browse our products.`
            : "Browse the catalog, then sign in to start shopping."}
        </p>
        {!isAuthenticated && (
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" onClick={() => navigate("/products")}>
              Browse Products
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate("/login")}>
              Sign In
            </Button>
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FEATURES.map((feature) => (
          <Link key={feature.to} to={feature.to} className="block h-full">
            <Card className="h-full p-6 transition-transform duration-200 hover:-translate-y-0.5">
              <h3 className="text-title-large font-medium text-on-surface">
                {feature.title}
              </h3>
              <p className="mt-2 text-body-medium text-outline">
                {feature.desc}
              </p>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default HomePage;
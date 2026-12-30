import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/ui";

export function HomeCTA() {
  const navigate = useNavigate();

  return (
    <section className="rounded-3xl bg-primary px-6 py-12 text-center sm:px-12 sm:py-16">
      <h2 className="text-headline-medium font-bold text-on-primary">
        Ready to find your next favorite?
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-body-medium text-on-primary/80">
        Explore our products and discover something you'll love.
      </p>

      <div className="mt-8">
        <Button variant="outline" size="lg" onClick={() => navigate("/products")}>
          Start Shopping
          <ArrowRight size={18} className="ml-2" />
        </Button>
      </div>
    </section>
  );
}
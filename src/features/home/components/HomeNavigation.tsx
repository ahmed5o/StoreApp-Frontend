import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HOME_CATEGORIES } from "@/features/home/data/home.data";

export function HomeNavigation() {
  return (
    <section>
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-label-medium font-semibold uppercase tracking-widest text-primary">
            Explore StoreApp
          </p>
          <h2 className="mt-2 text-headline-medium font-bold text-on-surface">
            Everything in one place.
          </h2>
          <p className="mt-2 text-body-medium text-outline">
            Where would you like to go today?
          </p>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-label-large font-semibold text-primary hover:gap-3 transition-all"
        >
          View all products
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {HOME_CATEGORIES.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              key={category.number}
              to={category.to}
              className="group rounded-2xl border border-outline-variant bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex size-12 items-center justify-center rounded-xl bg-surface-container text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
                  <Icon size={22} />
                </div>

                <span className="text-label-medium text-outline-variant">
                  {category.number}
                </span>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <div>
                  <h3 className="text-title-large font-semibold text-on-surface">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-body-medium text-outline">
                    {category.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-outline transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
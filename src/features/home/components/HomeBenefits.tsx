import { HOME_BENEFITS } from "@/features/home/data/home.data";

export function HomeBenefits() {
  return (
    <section className="border-t border-outline-variant pt-12">
      <div className="mb-10 text-center">
        <p className="text-label-medium font-semibold uppercase tracking-widest text-primary">
          The StoreApp Experience
        </p>
        <h2 className="mt-3 text-headline-medium font-bold text-on-surface">
          Shopping made simple.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-body-medium text-outline">
          Everything you need for a convenient and comfortable shopping
          experience.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
        {HOME_BENEFITS.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div key={benefit.title} className="text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
                <Icon size={25} />
              </div>

              <h3 className="mt-5 text-title-medium font-semibold text-on-surface">
                {benefit.title}
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-body-medium text-outline">
                {benefit.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
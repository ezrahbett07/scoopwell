import { flavors } from '@/lib/data';

export function Flavors() {
  return (
    <section id="flavors" className="border-y border-cream-200 bg-cream-100/60 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-4xl font-bold tracking-tight">Today&apos;s flavors</h2>
          <p className="mt-3 text-ink-soft">
            Six always on tap, six rotating. If you only try one, start with the
            Strawberry Buttermilk — it&apos;s the reason we opened.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {flavors.map((flavor) => (
            <article
              key={flavor.name}
              className={`group flex flex-col rounded-2xl border p-5 transition-shadow hover:shadow-md ${flavor.accent}`}
            >
              <div className="mb-4 flex items-start justify-between">
                <div
                  className={`h-12 w-12 rounded-full ${flavor.swatch} shadow-inner ring-1 ring-black/5`}
                  aria-hidden
                />
                <div className="flex flex-wrap justify-end gap-1">
                  {flavor.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-ink-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold">{flavor.name}</h3>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-ink-soft/70">
                {flavor.tagline}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                {flavor.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
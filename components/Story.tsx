import { story } from '@/lib/data';

export function Story() {
  return (
    <section id="story" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-berry">
              Since 2019
            </p>
            <h2 className="font-display text-4xl font-bold leading-tight tracking-tight">
              {story.heading}
            </h2>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-ink-soft">
            {story.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-cream-200 pt-10 md:grid-cols-4">
          {story.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-4xl font-bold text-berry">{stat.value}</dt>
              <dd className="mt-1 text-sm text-ink-soft">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
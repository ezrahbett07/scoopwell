import { ConeIllustration } from './ConeIllustration';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-3 inline-block rounded-full bg-mint/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mint-deep">
            Small batch · Churned daily
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Ice cream that
            <br />
            <span className="text-berry">tastes like the thing</span>
            <br />
            it claims to be.
          </h1>
          <p className="mt-5 max-w-md text-lg text-ink-soft">
            Twelve flavors, churned at 4am, on the counter by noon. No gums, no
            stabilizers — just dairy, sugar, fruit, and a great deal of patience.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#flavors"
              className="rounded-full bg-berry px-6 py-3 font-medium text-white transition-colors hover:bg-berry-deep"
            >
              See today&apos;s flavors
            </a>
            <a
              href="#story"
              className="rounded-full border border-ink/20 px-6 py-3 font-medium transition-colors hover:border-ink/50"
            >
              Our story
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <ConeIllustration className="w-64 max-w-full md:w-80" />
        </div>
      </div>
    </section>
  );
}
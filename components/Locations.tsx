import { MapPin, Clock } from 'lucide-react';
import { locations } from '@/lib/data';

export function Locations() {
  return (
    <section id="locations" className="border-t border-cream-200 bg-cream-100/60 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-4xl font-bold tracking-tight">Find a scoop</h2>
          <p className="mt-3 text-ink-soft">
            Three ways to get to us. The kiosk and the truck both run seasonal
            menus, so call ahead if you have your heart set on something.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {locations.map((location) => (
            <article
              key={location.name}
              className="flex flex-col rounded-2xl border border-cream-200 bg-white p-5"
            >
              <h3 className="font-display text-lg font-semibold">{location.name}</h3>
              <p className="mt-3 flex items-start gap-2 text-sm text-ink-soft">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-berry" />
                <span>
                  {location.address}
                  <br />
                  {location.city}
                </span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-ink-soft">
                <Clock className="h-4 w-4 shrink-0 text-berry" />
                {location.hours}
              </p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft/80">
                {location.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
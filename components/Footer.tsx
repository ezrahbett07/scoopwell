'use client';

import { useState } from 'react';
import { nav } from '@/lib/data';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'done'>('idle');

  return (
    <footer className="bg-ink py-14 text-cream-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-berry text-sm font-bold text-white">
              S
            </span>
            <span className="font-display text-xl font-semibold">Scoopwell</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream-100/70">
            Small-batch ice cream churned fresh every morning in Portland,
            Oregon. No gums, no stabilizers, no shortcuts.
          </p>
        </div>

        <nav className="text-sm">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-cream-100/50">
            Explore
          </h3>
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-cream-100/80 hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-cream-100/50">
            Flavor announcements
          </h3>
          <p className="mb-3 text-sm text-cream-100/70">
            One short email when a new seasonal flavor drops. No spam, ever.
          </p>
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (email.includes('@')) setStatus('done');
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setStatus('idle');
              }}
              placeholder="you@email.com"
              className="h-9 w-full rounded-md border border-cream-100/20 bg-transparent px-3 text-sm text-cream-50 placeholder:text-cream-100/40 focus:border-berry focus:outline-none"
            />
            <button
              type="submit"
              className="h-9 shrink-0 rounded-md bg-berry px-4 text-sm font-medium text-white hover:bg-berry-deep"
            >
              Join
            </button>
          </form>
          {status === 'done' ? (
            <p className="mt-2 text-xs text-mint">Thanks — you&apos;re on the list.</p>
          ) : null}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-cream-100/10 px-4 pt-6 text-xs text-cream-100/50">
        © {new Date().getFullYear()} Scoopwell Ice Cream Co. Made with cream,
        sugar, and patience.
      </div>
    </footer>
  );
}
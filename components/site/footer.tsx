'use client';

import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './reveal';

function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="label cursor-pointer transition-opacity hover:opacity-60"
    >
      (Back to top ↑)
    </button>
  );
}

const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'Studio', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-ink text-paper px-4 pt-20 pb-5 md:px-8 md:pt-28">
      <Reveal>
        <p className="label">(Ready when you are)</p>
      </Reveal>

      <Reveal className="mt-10 md:mt-14" y={48}>
        <a
          href="mailto:reachmgcstudio@gmail.com?subject=Project%20inquiry"
          className="group block"
          aria-label="Email MGC Studio to start a project"
        >
          <h2 className="display text-[9.1vw] md:text-[10vw]">
            <span className="block">Let&apos;s build</span>
            <span className="block pl-[6vw]">Something</span>
            <span className="flex items-center gap-[2vw]">
              Exceptional
              <ArrowUpRight
                className="size-[6vw] transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:-translate-y-2 md:size-[6vw]"
                strokeWidth={1.2}
              />
            </span>
          </h2>
        </a>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-4 md:mt-14">
        <a
          href="mailto:reachmgcstudio@gmail.com?subject=Project%20inquiry"
          className="bg-paper text-ink inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide uppercase transition-opacity hover:opacity-85"
        >
          Start a project
          <ArrowUpRight className="size-4" />
        </a>
        <a
          href="https://www.instagram.com/mgcstudio.in"
          target="_blank"
          rel="noreferrer"
          className="border-paper/30 hover:border-paper inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold tracking-wide uppercase transition-colors"
        >
          Instagram
          <ArrowUpRight className="size-4" />
        </a>
      </Reveal>

      <Reveal className="mt-20 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-3 md:mt-28">
        <nav aria-label="Footer navigation">
          <p className="label text-paper/40 mb-4">(Navigation)</p>
          <ul className="space-y-2">
            {NAV.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label text-paper/40 mb-4">(Studio details)</p>
          <address className="space-y-2 text-sm not-italic">
            <p>
              <a
                href="mailto:reachmgcstudio@gmail.com"
                className="underline-offset-4 hover:underline"
              >
                reachmgcstudio@gmail.com
              </a>
            </p>
            <p className="text-paper/60">
              New Rachana Park,
              <br />
              Kalyan, MH 421306 — India
            </p>
          </address>
        </div>
        <div>
          <p className="label text-paper/40 mb-4">(Socials)</p>
          <a
            href="https://www.instagram.com/mgcstudio.in"
            target="_blank"
            rel="noreferrer"
            className="text-sm underline-offset-4 hover:underline"
          >
            Instagram ↗
          </a>
        </div>
      </Reveal>

      <p
        aria-hidden
        className="display text-outline pointer-events-none mt-16 -mb-[3vw] w-full text-center text-[18vw] leading-none select-none"
      >
        MGC Studio
      </p>

      <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
        <p className="label text-paper/40 tracking-normal normal-case!">
          © 2026 MGC Studio
        </p>
        <BackToTop />
        <p className="label text-paper/60">『 Unlocking digital success 』</p>
      </div>
    </footer>
  );
}

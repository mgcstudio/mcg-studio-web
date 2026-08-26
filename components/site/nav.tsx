'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EASE } from './reveal';

const LINKS = [
  { label: 'Home', href: '#top', index: '01' },
  { label: 'Studio', href: '#studio', index: '02' },
  { label: 'Services', href: '#services', index: '03' },
  { label: 'Process', href: '#process', index: '04' },
  { label: 'FAQ', href: '#faq', index: '05' },
];

function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
    const tick = setTimeout(() => setTime(format()), 0);
    const id = setInterval(() => setTime(format()), 1000);
    return () => {
      clearTimeout(tick);
      clearInterval(id);
    };
  }, []);

  return (
    <p className="label hidden tabular-nums lg:block">
      (KALYAN, IN — {time ?? '--:--:--'} GMT+5:30)
    </p>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-4 py-4 text-white md:px-8 md:py-5">
          <a
            href="#top"
            className="display text-sm tracking-normal md:text-base"
            onClick={() => setOpen(false)}
          >
            MGC<sup>®</sup> Studio
          </a>
          <Clock />
          <div className="flex items-center gap-5 md:gap-8">
            <a
              href="mailto:reachmgcstudio@gmail.com"
              className="label hidden sm:block"
            >
              (Start a project)
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="label cursor-pointer"
            >
              {open ? '(Close)' : '(Menu)'}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            key="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#141412] px-4 pt-24 pb-6 text-[#f1f0ec] md:px-8"
          >
            <ul className="flex flex-col">
              {LINKS.map((link, i) => (
                <li key={link.label} className="border-b border-white/10">
                  <motion.a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.06,
                      duration: 0.5,
                      ease: EASE,
                    }}
                    className="group flex items-baseline justify-between py-3 md:py-4"
                  >
                    <span className="display text-[13vw] transition-transform duration-500 ease-out group-hover:translate-x-4 md:text-[6vw]">
                      {link.label}
                    </span>
                    <span className="label opacity-40">{link.index}</span>
                  </motion.a>
                </li>
              ))}
              <li className="border-b border-white/10">
                <motion.a
                  href="/contact"
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + LINKS.length * 0.06,
                    duration: 0.5,
                    ease: EASE,
                  }}
                  className="group flex items-center justify-between py-3 md:py-4"
                >
                  <span className="display text-[13vw] transition-transform duration-500 ease-out group-hover:translate-x-4 md:text-[6vw]">
                    Contact
                  </span>
                  <ArrowUpRight
                    className="size-6 md:size-8"
                    strokeWidth={1.5}
                  />
                </motion.a>
              </li>
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap items-end justify-between gap-4"
            >
              <div>
                <p className="label mb-2 opacity-40">(Say hello)</p>
                <a
                  href="mailto:reachmgcstudio@gmail.com"
                  className="text-sm underline underline-offset-4 md:text-base"
                >
                  reachmgcstudio@gmail.com
                </a>
              </div>
              <div>
                <p className="label mb-2 opacity-40">(Socials)</p>
                <a
                  href="https://www.instagram.com/mgcstudio.in"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm underline underline-offset-4 md:text-base"
                >
                  Instagram ↗
                </a>
              </div>
              <p className="label opacity-40">(Kalyan, Maharashtra — IN)</p>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

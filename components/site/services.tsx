'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { EASE } from './reveal';

interface Service {
  title: string;
  description: string;
  image: string;
}

const SERVICES: Service[] = [
  {
    title: 'Video Editing & Motion',
    description:
      'Short-form content, reels edits, and motion graphics that stop the scroll and tell your story.',
    image:
      'https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?q=80&w=1600&auto=format&fit=crop',
  },
  {
    title: 'Web Design & Development',
    description:
      'High-performance, conversion-focused websites built on a modern stack.',
    image:
      'https://images.unsplash.com/photo-1654618977232-a6c6dea9d1e8?q=80&w=1600&auto=format&fit=crop',
  },
  {
    title: 'E-Commerce Builds',
    description:
      'Storefronts engineered end to end — from product page to checkout — built to drive growth.',
    image:
      'https://images.unsplash.com/photo-1624996752380-8ec242e0f85d?q=80&w=1600&auto=format&fit=crop',
  },
  {
    title: 'SEO & Conversion Optimization',
    description:
      'Technical SEO, content strategy, and CRO that keep you ranking and turning visits into revenue.',
    image:
      'https://images.unsplash.com/photo-1726066012698-bb7a3abce786?q=80&w=1600&auto=format&fit=crop',
  },
  {
    title: 'Social Media & Email Marketing',
    description:
      'Campaigns and flows that keep your audience warm — across social channels and the inbox.',
    image:
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1600&auto=format&fit=crop',
  },
  {
    title: 'Paid Traffic & UGC',
    description:
      'Ads and creator content aimed at measurable returns, not vanity metrics.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop',
  },
];

export function Services() {
  const [open, setOpen] = useState<number>(0);
  const [hovered, setHovered] = useState<number | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 24, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 180, damping: 24, mass: 0.6 });

  return (
    <section
      id="services"
      className="scroll-mt-20 pt-24 pb-24 md:pt-36 md:pb-36"
    >
      <div className="px-4 md:px-8">
        <div className="flex items-baseline justify-between">
          <p className="label">(What we do)</p>
          <p className="label hidden sm:block">(Full-stack, under one roof)</p>
        </div>
        <h2 className="display mt-6 text-[10.4vw] md:text-[9vw]">
          Capabilities
        </h2>
      </div>

      <div
        className="relative mt-10 md:mt-16"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mx.set(e.clientX - rect.left);
          my.set(e.clientY - rect.top);
        }}
      >
        {/* Floating preview (desktop) */}
        <motion.div
          style={{ left: sx, top: sy }}
          className="pointer-events-none absolute z-10 hidden lg:block"
        >
          <motion.div
            animate={{
              opacity: hovered !== null ? 1 : 0,
              scale: hovered !== null ? 1 : 0.85,
              rotate: hovered !== null ? -2 : 0,
            }}
            transition={{ duration: 0.35, ease: EASE }}
            className="relative -mt-36 -ml-48 aspect-[4/3] w-96 overflow-hidden"
          >
            {SERVICES.map((service, i) => (
              <Image
                key={service.title}
                src={service.image}
                alt=""
                fill
                sizes="384px"
                className={`object-cover transition-opacity duration-300 ${i === hovered ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </motion.div>
        </motion.div>

        <ul>
          {SERVICES.map((service, i) => {
            const isOpen = open === i;
            return (
              <li
                key={service.title}
                className="border-border border-t last:border-b"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className="group flex w-full cursor-pointer items-baseline gap-4 px-4 py-6 text-left transition-colors md:gap-8 md:px-8 md:py-8"
                >
                  <span className="label text-muted-foreground w-8 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`display flex-1 text-[6.4vw] transition-colors duration-300 sm:text-3xl md:text-5xl ${isOpen ? '' : 'group-hover:text-muted-foreground'}`}
                  >
                    {service.title}
                  </span>
                  <span
                    aria-hidden
                    className={`relative size-4 shrink-0 self-center transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`}
                  >
                    <span className="absolute top-1/2 left-0 h-px w-full bg-current" />
                    <span className="absolute top-0 left-1/2 h-full w-px bg-current" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="panel"
                      id={`service-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-8 md:px-8 md:pl-20">
                        <p className="text-muted-foreground max-w-xl text-base leading-relaxed md:text-lg">
                          {service.description}
                        </p>
                        <div className="relative mt-6 aspect-[16/9] overflow-hidden lg:hidden">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 0px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { EASE, Reveal } from './reveal';

const KEY_VISUAL =
  'https://images.unsplash.com/photo-1493397212122-2b85dda8106b?q=80&w=2400&auto=format&fit=crop';

const STATS = [
  { value: '04', label: 'Core disciplines — video, web, commerce & growth' },
  { value: '2–4 wks', label: 'Typical marketing website, shipped' },
  { value: '6–10 wks', label: 'Full e-commerce builds, end to end' },
];

export function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section id="top" className="relative">
      <div className="flex items-baseline justify-between px-4 pt-20 md:px-8 md:pt-24">
        <Reveal y={12}>
          <p className="label">(Full-stack digital studio)</p>
        </Reveal>
        <Reveal y={12} delay={0.1}>
          <p className="label hidden sm:block">(Video · Web · E-Commerce)</p>
        </Reveal>
      </div>

      <div ref={visualRef} className="mt-4 overflow-hidden md:mt-5">
        <motion.div
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
          className="relative h-[40vh] md:h-[44vh]"
        >
          <motion.div style={{ y: imgY }} className="absolute inset-[-8%_0]">
            <Image
              src={KEY_VISUAL}
              alt="Architectural curves — key visual for MGC Studio"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 -mt-[10vw] px-4 md:-mt-[15vw] md:px-8">
        <h1 className="display text-[11.7vw] md:text-[min(10.5vw,15.5vh)]">
          <span className="block md:hidden">Unlocking</span>
          <span className="block pl-[7vw] md:hidden">Digital Success</span>
          <span className="text-outline block md:hidden">
            For Ambitious Brands
          </span>
          <span className="hidden md:block">Unlocking</span>
          <span className="hidden pl-[7vw] md:block">Digital</span>
          <span className="text-outline hidden md:block">Success</span>
          <span className="hidden pl-[7vw] text-[4vw] md:block">
            For Ambitious Brands
          </span>
        </h1>

        <div className="mt-10 flex flex-col justify-between gap-8 md:mt-12 md:flex-row md:items-end">
          <Reveal>
            <p className="max-w-md text-lg leading-snug font-medium tracking-tight text-pretty md:text-xl">
              We&apos;re a full-stack studio creating captivating web
              experiences, driving e-commerce growth, and maximizing digital
              impact.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:reachmgcstudio@gmail.com?subject=Project%20inquiry"
              className="group bg-ink text-paper hover:bg-ink/85 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide whitespace-nowrap uppercase transition-colors"
            >
              Start a project
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#services"
              className="group border-ink inline-flex items-center gap-2 border-b pb-1 text-sm font-semibold tracking-wide whitespace-nowrap uppercase"
            >
              See what we do
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <Reveal className="mt-14 md:mt-20">
          <div className="border-border grid grid-cols-1 gap-6 border-t pt-6 sm:grid-cols-3 sm:gap-0">
            {STATS.map((stat, i) => (
              <div
                key={stat.value}
                className={
                  i > 0 ? 'sm:border-border sm:border-l sm:pl-8' : undefined
                }
              >
                <p className="display text-4xl whitespace-nowrap md:text-5xl xl:text-6xl">
                  {stat.value}
                </p>
                <p className="label text-muted-foreground mt-3 max-w-[26ch] tracking-normal normal-case!">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

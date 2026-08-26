'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from './reveal';

const FAQ_ITEMS = [
  {
    id: 'services',
    title: 'What services does MGC Studio offer?',
    description:
      'We are a full-stack digital agency covering web design and development, e-commerce builds, social media and email marketing, conversion rate optimization, paid traffic, and user-generated content.',
  },
  {
    id: 'process',
    title: 'What does your process look like?',
    description:
      'We start with a discovery call to understand your goals, then move through strategy, design, build, and launch. You get regular updates at every stage, and we refine based on your feedback before going live.',
  },
  {
    id: 'timeline',
    title: 'How long does a typical project take?',
    description:
      'A standard marketing website usually ships in 2–4 weeks, while full e-commerce builds and larger engagements take 6–10 weeks depending on scope. We share a clear timeline before work begins.',
  },
  {
    id: 'cost',
    title: 'How much does a project cost?',
    description:
      'Every project is scoped individually. Share your goals with us and we will put together a clear, fixed quote — no hidden fees or surprise charges, and you only pay for what you need.',
  },
  {
    id: 'support',
    title: 'Do you offer support after launch?',
    description:
      'Yes. Every launch includes a support window, and we offer ongoing maintenance, content updates, and growth plans so your site stays fast, secure, and performing long after it goes live.',
  },
];

export function Faq() {
  const [open, setOpen] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="scroll-mt-20 px-4 py-24 md:px-8 md:py-36">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <div className="self-start lg:sticky lg:top-28">
          <p className="label">(FAQ)</p>
          <h2 className="display mt-6 text-[11vw] md:text-6xl">
            Questions,
            <br />
            answered
          </h2>
          <p className="text-muted-foreground mt-8 max-w-xs leading-relaxed">
            Everything you need to know about working with MGC Studio.
          </p>
          <a
            href="mailto:reachmgcstudio@gmail.com?subject=Question"
            className="border-ink mt-4 inline-block border-b pb-1 text-sm font-semibold tracking-wide uppercase"
          >
            Ask us anything
          </a>
        </div>

        <ul>
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === item.id;
            return (
              <li
                key={item.id}
                className="border-border border-t last:border-b"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left md:py-7"
                >
                  <span className="text-lg font-semibold tracking-tight text-balance md:text-2xl">
                    {item.title}
                  </span>
                  <span
                    aria-hidden
                    className={`relative size-4 shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`}
                  >
                    <span className="absolute top-1/2 left-0 h-px w-full bg-current" />
                    <span className="absolute top-0 left-1/2 h-full w-px bg-current" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="panel"
                      id={`faq-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="text-muted-foreground max-w-2xl pb-7 leading-relaxed md:text-lg">
                        {item.description}
                      </p>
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

import { Accordion } from '@/components/prsui/accordion';
import type { AccordionItem } from '@/components/prsui/accordion';

const FAQ_ITEMS: AccordionItem[] = [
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
    id: 'extra',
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

export const FaqAccordion = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 md:px-8 lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <div className="flex flex-col items-start gap-4">
          <p className="text-xs font-bold tracking-[0.3em] text-red-500 uppercase">
            FAQ
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-balance text-zinc-900 md:text-4xl">
            Frequently asked questions
          </h2>
          <p className="text-base leading-relaxed text-zinc-500">
            Everything you need to know about working with MGC Studio.
            Can&apos;t find your answer?{' '}
            <a
              href="/contact"
              className="font-medium text-zinc-900 underline decoration-red-500 underline-offset-4 transition-colors hover:text-red-500"
            >
              Get in touch
            </a>
            .
          </p>
        </div>

        <Accordion
          items={FAQ_ITEMS}
          defaultValue="services"
          classNames={{
            item: 'rounded-2xl border border-zinc-200',
          }}
        />
      </div>
    </section>
  );
};

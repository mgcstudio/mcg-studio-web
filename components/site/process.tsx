import { Reveal } from './reveal';

const STEPS = [
  {
    title: 'Discover',
    description:
      'A discovery call to understand your goals, your audience, and what success actually looks like for you.',
  },
  {
    title: 'Strategy',
    description:
      'We map the plan — scope, timeline, and milestones shared upfront. No surprises later.',
  },
  {
    title: 'Design & Build',
    description:
      'Design and development move in tight loops, with regular updates and your feedback shaping every stage.',
  },
  {
    title: 'Launch & Grow',
    description:
      'We ship, measure, and refine — then stick around with post-launch support so the work keeps performing.',
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="bg-ink text-paper scroll-mt-20 px-4 py-24 md:px-8 md:py-36"
    >
      <div className="flex items-baseline justify-between">
        <p className="label">(Process)</p>
        <p className="label hidden sm:block">(Milestones from day one)</p>
      </div>
      <Reveal className="mt-6">
        <h2 className="display text-[14vw] md:text-[9vw]">How we work</h2>
      </Reveal>

      <ol className="mt-12 md:mt-20">
        {STEPS.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.05}>
            <li className="grid grid-cols-[auto_1fr] items-start gap-5 border-t border-white/15 py-8 md:grid-cols-[1fr_1.4fr] md:gap-16 md:py-12">
              <span className="display text-outline text-16vw leading-none md:text-[7vw]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="md:grid md:grid-cols-[auto_1fr] md:items-baseline md:gap-10">
                <h3 className="display text-2xl md:text-3xl">{step.title}</h3>
                <p className="text-paper/60 mt-3 max-w-md leading-relaxed md:mt-0 md:text-lg">
                  {step.description}
                </p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

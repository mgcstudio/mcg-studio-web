import Image from 'next/image';
import { Reveal } from './reveal';

const WORDS = ['Strategy', 'Design', 'Development', 'Growth'];

const BAND_IMAGE =
  'https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2400&auto=format&fit=crop';

export function Intro() {
  return (
    <section id="studio" className="scroll-mt-20 px-4 py-24 md:px-8 md:py-36">
      <Reveal>
        <div className="flex items-baseline justify-between">
          <p className="label">(The studio)</p>
          <p className="label hidden sm:block">(Formerly PixelCypher Studio)</p>
        </div>
      </Reveal>

      <Reveal className="mt-10 md:mt-14">
        <h2 className="max-w-5xl text-3xl leading-[1.08] font-medium tracking-tight text-pretty md:text-5xl">
          Great work deserves more than a quiet corner of the internet.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <Reveal>
          <p className="label text-muted-foreground max-w-[30ch] tracking-normal normal-case!">
            Most teams we meet have built something significant — but online,
            nobody can tell.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-muted-foreground max-w-xl text-lg leading-relaxed md:text-xl">
            We close that gap with strategy, design, and engineering under one
            roof — so your presence finally matches the quality of what you
            actually do.
          </p>
        </Reveal>
      </div>

      <Reveal className="mt-20 md:mt-28" y={40}>
        <ul className="flex flex-col items-start">
          {WORDS.map((word) => (
            <li key={word}>
              <span className="display text-outline hover:text-ink cursor-default text-[8.8vw] transition-colors duration-300 hover:[-webkit-text-fill-color:currentColor]">
                {word}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-20 md:mt-28">
        <div className="relative h-[46vh] overflow-hidden md:h-[64vh]">
          <Image
            src={BAND_IMAGE}
            alt="Geometric building facade"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <p className="label text-muted-foreground">(MGC Studio)</p>
          <p className="label text-muted-foreground">
            (Kalyan, Maharashtra — IN)
          </p>
        </div>
      </Reveal>
    </section>
  );
}

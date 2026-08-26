import Image from 'next/image';
import { Reveal } from './reveal';

const QUOTE =
  'MGC Studio transformed our online presence — traffic, conversions, and revenue have never been higher.';

export function Testimonial() {
  return (
    <section className="bg-ink text-paper px-4 pt-4 pb-24 md:px-8 md:pb-36">
      <div className="border-t border-white/15 pt-16 md:pt-24">
        <Reveal>
          <p className="label">(Kind words)</p>
        </Reveal>
        <Reveal className="mt-12 md:mt-16" y={40}>
          <figure className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <blockquote className="text-2xl leading-[1.15] font-medium tracking-tight text-balance md:text-5xl">
              &ldquo;{QUOTE}&rdquo;
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4 md:mt-14">
              <Image
                src="https://picsum.photos/seed/mgc-client/128"
                alt=""
                width={56}
                height={56}
                className="size-12 rounded-full object-cover md:size-14"
              />
              <span className="text-left">
                <span className="block text-sm font-semibold tracking-wide uppercase">
                  Happy Customer
                </span>
                <span className="label text-paper/60 block tracking-normal normal-case!">
                  Ecommerce Founder
                </span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

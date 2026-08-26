import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with MGC Studio.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <main className="flex min-h-svh flex-col justify-between px-4 py-6 md:px-8">
      <div className="flex items-baseline justify-between">
        <Link href="/" className="display text-sm tracking-normal md:text-base">
          MGC<sup>®</sup> Studio
        </Link>
        <p className="label">(Get in touch)</p>
      </div>

      <div className="py-20">
        <p className="label text-muted-foreground">(Say hello)</p>
        <a
          href="mailto:reachmgcstudio@gmail.com?subject=Hello%20MGC%20Studio"
          className="group hover:text-muted-foreground mt-4 inline-flex flex-wrap items-baseline gap-x-[2vw] text-[8.5vw] leading-[1.02] font-semibold tracking-tight break-all underline decoration-1 underline-offset-8 md:text-[5vw]"
        >
          reachmgcstudio@gmail.com
          <ArrowUpRight
            className="size-[7vw] self-center transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 md:size-[3.5vw]"
            strokeWidth={1.5}
          />
        </a>
        <p className="text-muted-foreground mt-10 max-w-md leading-relaxed md:text-lg">
          Whether you have a question, a project idea, or just want to say hello
          — drop us a line and we&apos;ll take it from there.
        </p>
        <a
          href="https://www.instagram.com/mgcstudio.in"
          target="_blank"
          rel="noreferrer"
          className="border-ink mt-6 inline-flex items-center gap-2 border-b pb-1 text-sm font-semibold tracking-wide uppercase"
        >
          Instagram
          <ArrowUpRight className="size-4" />
        </a>
      </div>

      <div className="flex items-baseline justify-between">
        <Link
          href="/"
          className="label inline-flex items-center gap-2 transition-opacity hover:opacity-60"
        >
          <ArrowLeft className="size-3.5" /> (Back home)
        </Link>
        <p className="label text-muted-foreground">
          (Kalyan, Maharashtra — IN)
        </p>
      </div>
    </main>
  );
}

import type { Metadata } from 'next';
import { Nav } from '@/components/site/nav';
import { Hero } from '@/components/site/hero';
import { Marquee } from '@/components/site/marquee';
import { Intro } from '@/components/site/intro';
import { Services } from '@/components/site/services';
import { Process } from '@/components/site/process';
import { Testimonial } from '@/components/site/testimonial';
import { Faq } from '@/components/site/faq';
import { Footer } from '@/components/site/footer';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Intro />
        <Services />
        <Process />
        <Testimonial />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

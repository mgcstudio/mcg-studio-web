import type { Metadata } from 'next';
import { HeroDigitalSuccess } from '@/components/hero-digital-success';
import { Testimonial10 } from '@/components/testimonial10';
import { FaqAccordion } from '@/components/faq-accordion';
import { BoldFooter } from '@/components/footer-bold';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <main>
      <HeroDigitalSuccess />
      <Testimonial10 />
      <FaqAccordion />
      <BoldFooter />
    </main>
  );
}

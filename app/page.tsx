import type { Metadata } from 'next';
import { HeroDigitalSuccess } from '@/components/hero-digital-success';
import { ServicesSlideshow } from '@/components/services-slideshow';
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
      <ServicesSlideshow />
      <Testimonial10 />
      <FaqAccordion />
      <BoldFooter />
    </main>
  );
}

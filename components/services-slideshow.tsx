import Image from 'next/image';
import {
  Slideshow,
  SlideshowImageContainer,
  SlideshowImageWrap,
  SlideshowIndicator,
} from '@/components/systaliko-ui/slideshow';

interface Service {
  title: string;
  description: string;
  image: string;
}

const SERVICES: Service[] = [
  {
    title: 'Video Editing',
    description:
      'Short-form content, reels, and motion graphics that stop the scroll and tell your story.',
    image:
      'https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?q=80&w=2487&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Web Development',
    description:
      'High-performance, conversion-focused websites built on a modern stack.',
    image:
      'https://images.unsplash.com/photo-1654618977232-a6c6dea9d1e8?q=80&w=2486&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Backend Development',
    description:
      'Scalable APIs, dashboards, and infrastructure that power your product.',
    image:
      'https://images.unsplash.com/photo-1624996752380-8ec242e0f85d?q=80&w=2487&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'SEO Optimization',
    description:
      'Technical SEO, content strategy, and on-page optimization that keep you ranking.',
    image:
      'https://images.unsplash.com/photo-1726066012698-bb7a3abce786?q=80&w=2487&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];

export const ServicesSlideshow = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <Slideshow>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
            <div className="flex flex-col items-start">
              <p className="mb-4 text-xs font-bold tracking-[0.3em] text-red-500 uppercase">
                Our Services
              </p>
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-balance text-zinc-900 md:text-4xl">
                Services we offer
              </h2>
              <p className="mb-10 max-w-md text-base leading-relaxed text-zinc-500">
                From the first frame to the final build, we handle every layer
                of your digital presence.
              </p>
              <div className="flex flex-col text-zinc-900">
                {SERVICES.map((service, index) => (
                  <SlideshowIndicator
                    key={service.title}
                    index={index}
                    className="border-b border-zinc-200 py-3 first:border-t last:border-b-0"
                  >
                    {service.title}
                  </SlideshowIndicator>
                ))}
              </div>
            </div>

            <SlideshowImageContainer className="aspect-[4/3] rounded-2xl ring-1 ring-zinc-200 lg:aspect-[3/4]">
              {SERVICES.map((service, index) => (
                <SlideshowImageWrap
                  key={service.title}
                  index={index}
                  className="relative"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-zinc-950/80 to-transparent p-6 md:p-8">
                    <div className="flex flex-col gap-1">
                      <p className="text-lg font-bold text-white md:text-xl">
                        {service.title}
                      </p>
                      <p className="max-w-sm text-sm leading-relaxed text-zinc-300">
                        {service.description}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-zinc-400">
                      0{index + 1}
                    </span>
                  </div>
                </SlideshowImageWrap>
              ))}
            </SlideshowImageContainer>
          </div>
        </Slideshow>
      </div>
    </section>
  );
};

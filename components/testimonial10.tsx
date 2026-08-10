import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface Testimonial10Props {
  className?: string;
  label?: string;
  quote?: string;
  author?: {
    name: string;
    role: string;
    avatar: {
      src: string;
      alt: string;
      className?: string;
    };
  };
}

const Testimonial10 = ({
  className,
  label = 'Testimonials',
  quote = 'MGC Studio transformed our online presence — traffic, conversions, and revenue have never been higher.',
  author = {
    name: 'Happy Customer',
    role: 'Ecommerce Founder',
    avatar: {
      src: 'https://picsum.photos/seed/mgc-client/128',
      alt: 'Happy Customer',
    },
  },
}: Testimonial10Props) => {
  return (
    <section className={cn('bg-white py-20 text-zinc-900 md:py-28', className)}>
      <div className="container mx-auto max-w-5xl px-4 md:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="mb-8 text-xs font-bold tracking-[0.3em] text-red-500 uppercase">
            {label}
          </p>
          <span className="mb-6 block text-6xl leading-none text-red-500 select-none">
            &ldquo;
          </span>
          <blockquote className="mb-12 max-w-4xl text-2xl leading-snug font-medium text-balance text-zinc-900 md:text-4xl">
            {quote}
          </blockquote>
          <div className="flex items-center gap-3 md:gap-4">
            <Avatar className="size-12 ring-2 ring-zinc-200 md:size-16">
              <AvatarImage
                src={author.avatar.src}
                alt={author.avatar.alt}
                className={author.avatar.className}
              />
              <AvatarFallback>{author.name}</AvatarFallback>
            </Avatar>
            <div className="text-left">
              <p className="text-sm font-medium text-zinc-900 md:text-base">
                {author.name}
              </p>
              <p className="text-sm text-zinc-500 md:text-base">
                {author.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Testimonial10 };

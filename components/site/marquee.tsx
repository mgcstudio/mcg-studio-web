const WORDS = [
  'Video Editing',
  'Web Development',
  'E-Commerce',
  'Social Media',
  'SEO & CRO',
  'Paid Traffic',
  'UGC',
  'Motion Graphics',
];

function Star() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-[0.6em] shrink-0 fill-current"
    >
      <path d="M12 0c.9 6.2 5.8 11.1 12 12-6.2.9-11.1 5.8-12 12-.9-6.2-5.8-11.1-12-12C6.2 11.1 11.1 6.2 12 0Z" />
    </svg>
  );
}

function Row({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-[0.8em] pr-[0.8em]"
    >
      {WORDS.map((word, i) => (
        <span key={word} className="flex items-center gap-[0.8em]">
          <span className={i % 2 === 1 ? 'text-outline' : undefined}>
            {word}
          </span>
          <Star />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section className="bg-ink text-paper overflow-hidden py-5 md:py-6">
      <div className="animate-marquee display flex w-max text-3xl md:text-5xl">
        <Row />
        <Row ariaHidden />
      </div>
    </section>
  );
}

import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-between px-4 py-6 md:px-8">
      <div className="flex items-baseline justify-between">
        <Link href="/" className="display text-sm tracking-normal md:text-base">
          MGC<sup>®</sup> Studio
        </Link>
        <p className="label">(404)</p>
      </div>

      <div className="py-16">
        <h1 className="display text-outline text-[38vw] leading-none md:text-[24vw]">
          404
        </h1>
        <p className="mt-6 max-w-md text-lg font-medium tracking-tight text-pretty md:text-xl">
          This page doesn&apos;t exist — either we messed up, or you just got
          lost.
        </p>
        <Link
          href="/"
          className="bg-ink text-paper mt-8 inline-block rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide uppercase transition-opacity hover:opacity-85"
        >
          Back home
        </Link>
      </div>

      <p className="label text-muted-foreground">
        『 Unlocking digital success 』
      </p>
    </main>
  );
}

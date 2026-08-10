import { Link03 } from '@/components/prsui/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4 font-sans">
      <div className="flex flex-col items-center gap-8 text-center">
        <div className="space-y-3">
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
            404
          </h1>
          <p className="text-xl font-medium text-zinc-400 sm:text-2xl">
            Either <span className="text-white">we 🤦‍♂️</span> messed up or <br />
            <span className="text-white">U 🫵</span> jusst Lost
          </p>
        </div>

        <p className="max-w-sm text-sm leading-relaxed text-zinc-500">
          The page doesn&apos;t exist or something went wrong on our end.
        </p>

        <Link03
          href="/"
          className="mt-2 text-sm font-medium tracking-wide text-zinc-200 uppercase"
        >
          Go back home
        </Link03>
      </div>
    </main>
  );
}

import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-73px)] flex-col items-center justify-center px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
          Stop Missing The Right Jobs.
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Precision-matched job discovery delivered daily at 9AM.
        </p>
        <div className="mt-10">
          <Link
            href="/settings"
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start Tracking
          </Link>
        </div>
      </div>
    </main>
  );
}

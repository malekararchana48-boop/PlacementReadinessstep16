export default function DigestPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-serif text-3xl font-semibold text-foreground">
        Daily Digest
      </h1>
      <p className="mt-2 text-muted-foreground">
        Your personalized job summary delivered at 9AM
      </p>

      <div className="mt-16 flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-20">
        <p className="text-center text-muted-foreground">
          Daily digest feature coming soon.
          <br />
          <span className="text-sm">
            Soon you will receive a curated summary of new job matches every morning.
          </span>
        </p>
      </div>
    </main>
  );
}

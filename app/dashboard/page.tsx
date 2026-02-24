export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-serif text-3xl font-semibold text-foreground">
        Dashboard
      </h1>
      <p className="mt-2 text-muted-foreground">
        Your personalized job matches
      </p>

      <div className="mt-16 flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-20">
        <p className="text-muted-foreground">
          No jobs yet. In the next step, you will load a realistic dataset.
        </p>
      </div>
    </main>
  );
}

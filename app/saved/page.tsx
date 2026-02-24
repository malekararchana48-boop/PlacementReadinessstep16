export default function SavedPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-serif text-3xl font-semibold text-foreground">
        Saved Jobs
      </h1>
      <p className="mt-2 text-muted-foreground">
        Jobs you have bookmarked for later
      </p>

      <div className="mt-16 flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-20">
        <p className="text-center text-muted-foreground">
          No saved jobs yet.
          <br />
          <span className="text-sm">
            When you find interesting opportunities, save them here for quick access.
          </span>
        </p>
      </div>
    </main>
  );
}

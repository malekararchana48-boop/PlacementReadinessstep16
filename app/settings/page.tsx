export default function SettingsPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="font-serif text-3xl font-semibold text-foreground">
        Preferences
      </h1>
      <p className="mt-2 text-muted-foreground">
        Configure your job search criteria
      </p>

      <div className="mt-10 space-y-8">
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">
            Role Keywords
          </label>
          <input
            type="text"
            placeholder="e.g., Software Engineer, Product Manager"
            className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">
            Preferred Locations
          </label>
          <input
            type="text"
            placeholder="e.g., San Francisco, New York, Remote"
            className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">
            Mode
          </label>
          <div className="flex gap-4">
            {["Remote", "Hybrid", "Onsite"].map((mode) => (
              <label
                key={mode}
                className="flex items-center gap-2 text-sm text-foreground"
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-input text-primary focus:ring-ring"
                />
                {mode}
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">
            Experience Level
          </label>
          <select className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
            <option value="">Select experience level</option>
            <option value="entry">Entry Level (0-2 years)</option>
            <option value="mid">Mid Level (3-5 years)</option>
            <option value="senior">Senior Level (5+ years)</option>
            <option value="lead">Lead / Principal</option>
          </select>
        </div>
      </div>
    </main>
  );
}

// Shown on the homepage only when MONGODB_URI is not configured yet.
// Helps the owner finish setup on first run. Customers never see it once the DB is set.
export default function SetupNotice() {
  return (
    <section className="container-x pt-8">
      <div className="card border-volt/30 bg-volt/5 p-6">
        <div className="flex items-start gap-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-volt text-ink">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="text-sm">
            <p className="font-bold text-bone">Database not connected yet</p>
            <p className="mt-1 text-muted">
              Add your <code className="rounded bg-ink px-1.5 py-0.5 text-volt">MONGODB_URI</code> to{" "}
              <code className="rounded bg-ink px-1.5 py-0.5 text-volt">.env.local</code> (locally) or your Vercel
              Environment Variables, then run <code className="rounded bg-ink px-1.5 py-0.5 text-volt">npm run seed</code>{" "}
              to load demo caps. See <code className="rounded bg-ink px-1.5 py-0.5 text-volt">README.md</code> for the
              full step-by-step.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

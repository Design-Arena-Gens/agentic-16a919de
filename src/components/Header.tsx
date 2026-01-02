export function Header() {
  return (
    <header className="w-full rounded-3xl bg-gradient-to-br from-white/90 to-white/40 p-8 shadow-soft backdrop-blur-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-nimbus-slate">
            NextNimbus AI Assistant
          </h1>
          <p className="mt-2 text-base text-nimbus-slate/70">
            Smart Business Support
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-nimbus-blue-100 bg-white px-4 py-3">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-nimbus-blue-500 to-nimbus-blue-400 text-white shadow-soft" />
          <div>
            <p className="text-xs uppercase tracking-wider text-nimbus-blue-600">
              Status
            </p>
            <p className="text-sm font-medium text-nimbus-slate">
              Online · Ready to assist
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

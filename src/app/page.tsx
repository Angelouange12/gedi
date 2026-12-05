export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-slate-50 p-8">
      <div className="max-w-xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-900">
          GEDI
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          Gestion Électronique des Documents Intelligente
        </h1>
        <p className="mt-4 text-slate-600">
          The backend foundation is running. The user interface is built in the
          next steps.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          Backend status:{" "}
          <a className="font-medium text-blue-900 underline" href="/api/health">
            /api/health
          </a>
        </p>
      </div>
    </main>
  );
}

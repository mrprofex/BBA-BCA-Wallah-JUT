import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { login } from "./actions";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const hasError = params.error !== undefined;

  return (
    <main className="grid min-h-screen place-items-center bg-cream-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-400 text-sm font-black text-slate-900">
            BW
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            BBA/BCA Wallah
          </span>
        </div>

        <div className="card-surface p-8">
          <h1 className="text-xl font-extrabold text-slate-900">Admin Login</h1>
          <p className="mt-1 text-sm text-slate-500">
            Authorized administrators only.
          </p>

          {hasError ? (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
              Invalid username or password.
            </p>
          ) : null}

          <form action={login} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="username"
                className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500"
              >
                Username
              </label>
              <input
                id="username"
                name="username"
                required
                autoComplete="username"
                className="w-full rounded-xl border border-cream-300 bg-white/80 px-3 py-2 text-sm text-slate-700 shadow-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="w-full rounded-xl border border-cream-300 bg-white/80 px-3 py-2 text-sm text-slate-700 shadow-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-400 px-4 py-2.5 font-bold text-slate-900 transition-colors hover:bg-brand-300"
            >
              Login
              <Icon name="arrow" size={16} />
            </button>
          </form>
        </div>

        <Link
          href="/"
          className="mt-6 block text-center text-sm font-semibold text-slate-500 hover:text-brand-700"
        >
          ← Back to website
        </Link>
      </div>
    </main>
  );
}
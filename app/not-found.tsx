import Link from "next/link";
import { Container } from "@/components/site/Container";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <section className="bg-cream-50/40">
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-3xl bg-brand-100 text-brand-700">
          <Icon name="search" size={30} />
        </div>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-slate-600">
          The resource or page you are looking for is not available. It may have
          been moved or not added yet.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-2xl bg-brand-400 px-5 py-3 font-bold text-slate-900 transition-colors hover:bg-brand-300"
          >
            Back to home
          </Link>
          <Link
            href="/resources"
            className="rounded-2xl border border-cream-300 bg-white/80 px-5 py-3 font-bold text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-800"
          >
            Browse resources
          </Link>
        </div>
      </Container>
    </section>
  );
}
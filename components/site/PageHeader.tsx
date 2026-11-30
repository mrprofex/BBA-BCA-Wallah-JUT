import { Container } from "@/components/site/Container";

type PageHeaderProps = {
  badge?: string;
  title: string;
  description?: string;
};

export function PageHeader({ badge, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-cream-200/70 bg-cream-100/40">
      <Container className="py-12 sm:py-16">
        {badge ? (
          <span className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-bold text-brand-800">
            {badge}
          </span>
        ) : null}
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">
            {description}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
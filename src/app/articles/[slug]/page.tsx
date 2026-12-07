import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell, { PageCta, PageHeader } from "@/components/layout/PageShell";
import { articles } from "@/config/articles";
import { products } from "@/config/products";
import { site } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} | ${site.name}`,
    description: article.summary,
    alternates: { canonical: `/articles/${article.slug}` },
  };
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const service = products.find((p) => p.slug === article.serviceSlug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.published,
    author: { "@type": "Person", name: site.founder, url: site.founderUrl },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/articles/${article.slug}`,
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        eyebrow={`${article.issue} · ${article.tag}`}
        title={article.title}
        intro={article.summary}
        crumbs={[
          { label: "Articles", href: "/articles" },
          { label: article.issue, href: `/articles/${article.slug}` },
        ]}
      />

      <article className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-12 md:px-8">
        <div className="md:col-span-8">
          {article.mathNote && (
            <p className="mb-10 border-l-4 border-orange bg-rule/30 p-4 text-sm text-graphite">
              {article.mathNote}
            </p>
          )}

          <div className="space-y-12">
            {article.sections.map((s) => (
              <section key={s.heading} className="border-t border-rule pt-6">
                <h2 className="text-2xl font-semibold tracking-tight">{s.heading}</h2>
                <div className="mt-4 space-y-4 text-lg text-graphite">
                  {s.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <aside className="md:col-span-4">
          <div className="border border-ink p-6">
            <p className="text-sm text-graphite">Published</p>
            <p className="mt-1 font-semibold">{article.published}</p>
            <p className="mt-4 text-sm text-graphite">Reading time</p>
            <p className="mt-1 font-semibold">{article.readTime}</p>

            {service && (
              <div className="mt-8 border-t border-rule pt-6">
                <p className="text-sm font-semibold text-orange">Related system</p>
                <h3 className="mt-1 text-xl font-semibold">{service.name}</h3>
                <p className="mt-2 text-sm text-graphite">{service.body}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-5 inline-flex min-h-11 items-center border border-ink px-4 text-sm font-semibold hover:bg-ink hover:text-sheet"
                >
                  See {service.name} →
                </Link>
              </div>
            )}
          </div>
        </aside>
      </article>

      <PageCta whatsappMessage={`Hi Taameer Studio, I read "${article.issue}" and want to check this leak in my business.`} />
    </PageShell>
  );
}

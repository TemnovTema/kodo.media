import type { Metadata } from "next";
import { CatalogShell } from "@/components/catalog-shell";
import { CommunityFeatureArticle } from "@/components/community-feature-article";
import { CommunityArticleShelf } from "@/components/community-article-shelf";
import { articles, rubrics } from "@/lib/content";

export const metadata: Metadata = {
  title: "Статьи",
  description:
    "Статьи KODO о разработке с ИИ.",
};

export default function ArticlesPage() {
  const featured = articles.find((article) => article.slug === "why-vibe-coding-needs-an-editor");
  const entries = articles.filter((article) => article !== featured).map(({ slug, title, rubric }) => ({
    slug,
    title,
    tag: rubrics.find((item) => item.slug === rubric)?.title ?? rubric,
  }));

  return (
    <CatalogShell title="Статьи">
      <div className="mx-auto max-w-[70rem]">
        {featured && <CommunityFeatureArticle article={featured} />}
        <section className="mt-14 lg:mt-24">
          <h2 className="mb-5 font-sans! text-3xl leading-tight tracking-tight">
            Другие статьи сообщества
          </h2>
          <CommunityArticleShelf articles={entries} />
        </section>
      </div>
    </CatalogShell>
  );
}

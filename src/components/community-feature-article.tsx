import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/content";
import { getArticleVisualAsset } from "@/lib/visual-assets";

export function CommunityFeatureArticle({ article }: { article: Article }) {
  const visual = getArticleVisualAsset(article.slug);

  return (
    <article aria-label="Закреплённая статья">
      <Link
        href={`/articles/${article.slug}`}
        className="group grid items-center gap-6 md:grid-cols-2 md:gap-12 lg:gap-16"
      >
        <div className="flex flex-col items-start md:self-stretch md:pt-6 md:pb-2">
          <h2 className="max-w-md font-sans! text-[2rem] leading-[1.12] tracking-tight">
            {article.title}
          </h2>
          <p className="mt-5 max-w-md text-base leading-snug text-[var(--color-text-soft)] md:mt-8">
            {article.excerpt}
          </p>
          <div className="mt-auto flex items-center gap-3 pt-8 text-sm">
            <Image src="/brand/logologo.png" alt="" width={36} height={36} className="size-9 rounded-full bg-[#1a181d] object-contain p-1.5" />
            <div>
              <p>Редакция KODO</p>
              <p className="text-[var(--color-text-soft)]">{article.publishedAt} · {article.readingTime}</p>
            </div>
          </div>
        </div>
        <div className="relative order-first aspect-video overflow-hidden rounded-2xl md:order-last">
          <Image src={visual.src} alt="" fill preload unoptimized className="object-cover" />
        </div>
      </Link>
    </article>
  );
}

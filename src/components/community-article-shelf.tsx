"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getArticleVisualAsset } from "@/lib/visual-assets";

type Entry = { slug: string; title: string; tag: string };

export function CommunityArticleShelf({ articles }: { articles: Entry[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const tags = [null, ...new Set(articles.map((article) => article.tag))];
  const visible = articles.filter((article) => !selected || article.tag === selected);

  return (
    <div className="mx-auto max-w-[70rem]">
      <div role="group" aria-label="Фильтр по тегам" className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag ?? "all"}
            type="button"
            aria-pressed={selected === tag}
            onClick={() => setSelected(tag)}
            className="cursor-pointer rounded-full bg-[#1a181d] px-4 py-2 font-mono text-sm text-[var(--color-text-soft)] hover:text-[var(--color-text)] aria-pressed:bg-[var(--color-text)] aria-pressed:text-[#1a181d]"
          >
            {tag ?? "Все"}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
        {visible.map(({ slug, title, tag }) => (
          <Link key={slug} href={`/articles/${slug}`} className="group overflow-hidden rounded-3xl bg-[#1a181d]">
            <div className="relative aspect-video">
              <Image src={getArticleVisualAsset(slug).src} alt="" fill unoptimized className="object-cover" />
            </div>
            <div className="p-6 lg:min-h-[14.75rem] lg:p-8">
              <span className="inline-flex items-center rounded-full bg-black/35 px-4 py-2 font-mono text-sm leading-4">{tag}</span>
              <h2 className="mt-3 font-sans! text-2xl font-normal leading-[1.04] tracking-[-0.025em]">{title}</h2>
              <p className="mt-4 text-sm text-[var(--color-text-soft)]">Редакция KODO</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

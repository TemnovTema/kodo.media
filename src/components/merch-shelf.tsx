"use client";

import { useState } from "react";
import type { MerchItem } from "@/lib/content";
import { MerchCard } from "@/components/merch-card";

const filters = ["Все", "Одежда", "Печатное"] as const;

export function MerchShelf({ items }: { items: MerchItem[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Все");
  const visibleItems = items.filter(item => filter === "Все" || item.category === filter);

  return (
    <div>
      <div role="group" aria-label="Категория товаров" className="mb-4 flex gap-4">
        {filters.map(category => (
          <button key={category} type="button" aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className="min-h-11 cursor-pointer text-xs uppercase text-[var(--color-text-muted)] hover:text-[var(--color-text-soft)] aria-pressed:text-[var(--color-text)]">
            {category}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
        {visibleItems.map(item => <MerchCard key={item.slug} item={item} />)}
      </div>
    </div>
  );
}

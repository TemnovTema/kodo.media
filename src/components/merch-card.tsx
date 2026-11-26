import Image from "next/image";
import Link from "next/link";
import type { MerchItem } from "@/lib/content";

export function MerchCard({ item }: { item: MerchItem }) {
  return (
    <Link href={`/merch/${item.slug}`} className="block min-w-0">
      <div className="relative aspect-[2/3] overflow-hidden bg-[var(--color-surface)]">
        <Image src={item.imageSrc} alt={item.imageAlt} fill
          sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
      </div>
      <div className="mt-2 text-base leading-tight">
        <p>{item.title}</p>
        <p>{item.price}</p>
      </div>
    </Link>
  );
}

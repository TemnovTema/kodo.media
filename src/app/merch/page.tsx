import { CatalogShell } from "@/components/catalog-shell";
import { MerchShelf } from "@/components/merch-shelf";
import { merchItems } from "@/lib/content";

export const metadata = { title: "Магазин" };

export default function Page() {
  return (
    <CatalogShell title="Магазин">
      <MerchShelf items={merchItems} />
    </CatalogShell>
  );
}

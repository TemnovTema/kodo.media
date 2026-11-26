import { CatalogShell } from "@/components/catalog-shell";
import { AuthorPostCard } from "@/components/author-post-card";
import { authorPosts } from "@/lib/content";

export const metadata = { title: "Блог" };

export default function Page() {
  return (
    <CatalogShell title="Блог">
      <div className="grid gap-x-12 gap-y-9 lg:grid-cols-2 xl:gap-x-16">
        {authorPosts.map((post) => <AuthorPostCard key={post.id} post={post} variant="community" />)}
      </div>
    </CatalogShell>
  );
}

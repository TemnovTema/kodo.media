import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LibraryResourceCard } from "@/components/library-resource-card";
import {
  getLibraryFolderBySlug,
  getLibraryItemsBySlugs,
  libraryFolders,
} from "@/lib/content";

type LibraryFolderPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return libraryFolders.map((folder) => ({
    slug: folder.slug,
  }));
}

export async function generateMetadata({
  params,
}: LibraryFolderPageProps): Promise<Metadata> {
  const { slug } = await params;
  const folder = getLibraryFolderBySlug(slug);

  if (!folder) {
    return {};
  }

  return {
    title: folder.title,
    description: folder.summary,
  };
}

export default async function LibraryFolderPage({
  params,
}: LibraryFolderPageProps) {
  const { slug } = await params;
  const folder = getLibraryFolderBySlug(slug);

  if (!folder) {
    notFound();
  }

  const resources = getLibraryItemsBySlugs(folder.resourceSlugs);
  const isSingleExternalDirectory =
    resources.length === 1 && Boolean(resources[0]?.externalUrl);

  return (
    <div className="page-stack">
      <div className="detail-rail-shell">
        <div className="max-w-4xl space-y-8">
          <h1 className="sr-only">{folder.title}</h1>
          {folder.sourceUrl &&
              folder.sourceLabel &&
              !isSingleExternalDirectory ? (
                <a
                  href={folder.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="content-action content-action--external"
                >
                  Источник: {folder.sourceLabel}
                  <span
                    aria-hidden="true"
                    className="content-action__icon"
                  >
                    ↗
                  </span>
                </a>
              ) : null}


          <section aria-label="Материалы папки" className="space-y-5">
            {resources.map((resource, index) => (
              <LibraryResourceCard
                key={resource.slug}
                resource={resource}
                priority={index === 0}
              />
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}

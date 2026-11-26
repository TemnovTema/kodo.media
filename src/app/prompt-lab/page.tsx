import type { Metadata } from "next";
import { CatalogShell } from "@/components/catalog-shell";
import { PromptLabEditor } from "@/components/prompt-lab-editor";

export const metadata: Metadata = {
  title: "ПромтЛаб",
  description:
    "Редактор постановки задачи для AI-агента: контекст, ограничения и критерии готовности.",
};

export default function PromptLabPage() {
  return (
    <CatalogShell title="ПромтЛаб">
      <PromptLabEditor />
    </CatalogShell>
  );
}

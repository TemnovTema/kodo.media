import type { Metadata } from "next";
import { TestCard } from "@/components/test-card";
import { diagnosticTests } from "@/lib/content";

export const metadata: Metadata = {
  title: "Тесты",
  description:
    "Практические тесты по постановке задач AI-агентам, работе с кодом, интерфейсам и релизу.",
};

export default function TestsPage() {
  return (
    <section className="page-stack pt-2">
      <h1 className="sr-only">Тесты</h1>

      <section aria-label="Каталог тестов">
        <div className="grid gap-5 md:grid-cols-2 md:gap-6 xl:gap-7">
          {diagnosticTests.map((test, index) => (
            <TestCard key={test.slug} test={test} index={index} />
          ))}
        </div>
      </section>
    </section>
  );
}

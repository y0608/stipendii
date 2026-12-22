import { SavedList } from "@/components/saved-list";
import { createMetadata } from "@/lib/metadata";
import { getScholarships } from "@/lib/scholarships";

export const metadata = {
  ...createMetadata({ title: "Запазени стипендии", path: "/zapazeni/" }),
  robots: { index: false },
};

export default function SavedPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-10 sm:px-8 sm:pt-14">
      <h1 className="font-display text-[2.1rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
        Запазени стипендии
      </h1>
      <SavedList scholarships={getScholarships()} />
    </div>
  );
}

import { ArtistsSearchClient } from "./ArtistsSearchClient";

export default function ArtistsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-50">جستجوی هنرمندان</h1>
        <p className="mt-2 text-sm leading-7 text-zinc-400">
          نام هنرمند را جستجو کنید یا از دسته‌بندی‌ها استفاده کنید. (فعلاً با
          داده‌های ساختگی)
        </p>
      </div>
      <ArtistsSearchClient />
    </div>
  );
}

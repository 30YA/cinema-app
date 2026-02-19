"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  artistCategories,
  artistsMock,
  citiesMock,
  type Artist,
  type ArtistCategory,
  type Gender,
} from "@/lib/mock/artists";

type Filters = {
  category: ArtistCategory | "همه";
  gender: Gender | "همه";
  city: string | "همه";
};

const genders: Array<Filters["gender"]> = ["همه", "زن", "مرد", "سایر"];

function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <Link
      href={`/artists/${artist.id}`}
      className="group rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5 hover:border-red-600/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-semibold text-zinc-100 group-hover:text-red-300">
            {artist.fullName}
          </div>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-zinc-900 px-2 py-1 text-zinc-300 ring-1 ring-zinc-800">
              {artist.category}
            </span>
            <span className="rounded-full bg-zinc-900 px-2 py-1 text-zinc-300 ring-1 ring-zinc-800">
              {artist.gender}
            </span>
            <span className="rounded-full bg-zinc-900 px-2 py-1 text-zinc-300 ring-1 ring-zinc-800">
              {artist.city}
            </span>
          </div>
        </div>
        <div className="mt-1 inline-flex size-10 items-center justify-center rounded-xl bg-red-600/15 text-sm font-semibold text-red-300 ring-1 ring-red-600/30">
          {artist.fullName.slice(0, 1)}
        </div>
      </div>
      <p className="mt-4 line-clamp-2 text-sm leading-7 text-zinc-400">
        {artist.about}
      </p>
    </Link>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-2 text-xs text-zinc-400">
      <span>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 text-sm text-zinc-100 outline-none ring-0 focus:border-red-600/40"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-zinc-950">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ArtistsSearchClient() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>({
    category: "همه",
    gender: "همه",
    city: "همه",
  });

  const hasSearchOrFilters =
    query.trim().length > 0 ||
    filters.category !== "همه" ||
    filters.gender !== "همه" ||
    filters.city !== "همه";

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    return artistsMock
      .filter((a) => {
        if (filters.category !== "همه" && a.category !== filters.category)
          return false;
        if (filters.gender !== "همه" && a.gender !== filters.gender)
          return false;
        if (filters.city !== "همه" && a.city !== filters.city) return false;
        return true;
      })
      .filter((a) => {
        if (!q) return true;
        const hay = `${a.fullName} ${a.category} ${a.city}`.toLowerCase();
        return hay.includes(q);
      });
  }, [query, filters]);

  const categoryOptions = useMemo(
    () => ["همه", ...artistCategories],
    [],
  );
  const cityOptions = useMemo(() => ["همه", ...citiesMock], []);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <label className="flex flex-1 flex-col gap-2 text-xs text-zinc-400">
            <span>جستجو</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="مثلاً: مهسا، کارگردان، تهران..."
              className="h-11 rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 text-sm text-zinc-100 outline-none focus:border-red-600/40"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilters({ category: "همه", gender: "همه", city: "همه" });
              }}
              className="h-11 rounded-xl border border-zinc-800 bg-zinc-950/40 px-4 text-sm font-semibold text-zinc-200 hover:bg-zinc-900"
            >
              پاک کردن
            </button>
            <div className="h-11 rounded-xl bg-red-600/15 px-4 text-sm font-semibold text-red-300 ring-1 ring-red-600/30 inline-flex items-center">
              {results.length} نتیجه
            </div>
          </div>
        </div>

        {hasSearchOrFilters ? (
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <Select
              label="دسته‌بندی"
              value={filters.category}
              onChange={(v) =>
                setFilters((p) => ({ ...p, category: v as Filters["category"] }))
              }
              options={categoryOptions}
            />
            <Select
              label="جنسیت"
              value={filters.gender}
              onChange={(v) =>
                setFilters((p) => ({ ...p, gender: v as Filters["gender"] }))
              }
              options={genders}
            />
            <Select
              label="شهر"
              value={filters.city}
              onChange={(v) => setFilters((p) => ({ ...p, city: v }))}
              options={cityOptions}
            />
          </div>
        ) : (
          <div className="mt-5">
            <div className="text-xs text-zinc-400">دسته‌بندی‌ها</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {artistCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    setFilters((p) => ({ ...p, category: cat as ArtistCategory }))
                  }
                  className="rounded-full bg-zinc-900 px-4 py-2 text-sm text-zinc-200 ring-1 ring-zinc-800 hover:ring-red-600/40"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-8 text-center">
          <div className="text-base font-semibold text-zinc-100">
            نتیجه‌ای پیدا نشد
          </div>
          <div className="mt-2 text-sm leading-7 text-zinc-400">
            عبارت جستجو یا فیلترها را تغییر دهید.
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((a) => (
            <ArtistCard key={a.id} artist={a} />
          ))}
        </div>
      )}
    </div>
  );
}


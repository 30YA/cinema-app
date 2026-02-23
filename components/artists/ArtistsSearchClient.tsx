"use client";

import { useMemo, useState } from "react";
import {
  artistCategories,
  artistsMock,
  citiesMock,
  type Gender,
} from "@/lib/mock/artists";
import { ChevronDown, MoveLeft, Search, X } from "lucide-react";
import { splitPattern } from "@/lib/utils/split-pattern";
import Image from "next/image";
import ArtistCard from "./Card";
import NotFoundSearch from "../common/NotFoundSearch";
import { Chip, Input, Select as UiKitSelect } from "@dgshahr/ui-kit";
import { chevronCn } from "@/lib/utils/chevronCn";
import { isMobile } from "react-device-detect";

type CategoryTitle = (typeof artistCategories)[number]["title"];

type Filters = {
  category: CategoryTitle[];
  gender: Gender | "همه";
  city: string | "همه";
};
const genders: Array<Filters["gender"]> = ["همه", "زن", "مرد", "سایر"];

export function ArtistsSearchClient() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>({
    category: [],
    gender: "همه",
    city: "همه",
  });

  const hasSearchOrFilters =
    query.trim().length > 0 ||
    filters.category.length > 0 ||
    filters.gender !== "همه" ||
    filters.city !== "همه";

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    return artistsMock
      .filter((a) => {
        if (
          filters.category.length > 0 &&
          !filters.category.includes(a.category)
        )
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
    () => artistCategories.map((c) => c.title as CategoryTitle),
    [],
  );
  const cityOptions = useMemo(() => ["همه", ...citiesMock], []);

  const rows = splitPattern(artistCategories);

  return (
    <div className="space-y-12 relative">
      <div className="flex flex-col items-center justify-center gap-5">
        <h1 className="text-[32px] text-zinc-50 w-full text-center">
          دسته بندی رو سرچ کن یا انتخاب کن
        </h1>
        <div className="relative md:w-[526px] w-full">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="مثلاً: مهسا، کارگردان، تهران..."
            rightIcon={<Search className="text-zinc-500" size={20} />}
            containerClassName="rounded-full!"
            leftIcon={
              !!query.length ? (
                <X
                  size={20}
                  onClick={() => {
                    setQuery("");
                  }}
                  className="absolute cursor-pointer left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                />
              ) : undefined
            }
          />
        </div>
        {hasSearchOrFilters && (
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <UiKitSelect<CategoryTitle>
              value={filters.category}
              searchable={false}
              mode="multiple"
              popoverPosition="bottom-left"
              onChange={(value) =>
                setFilters((p) => ({
                  ...p,
                  category: value,
                }))
              }
              options={categoryOptions.map((o) => ({
                value: o,
                label: o,
              }))}
              customInput={(isOpen) => (
                <Chip
                  label="دسته‌بندی"
                  badgeNumber={filters.category.length || undefined}
                  size={isMobile ? "small" : "large"}
                  filled={isOpen || filters.category.length > 0}
                  leftIcon={
                    <ChevronDown size={25} className={chevronCn(isOpen)} />
                  }
                />
              )}
            />
            <UiKitSelect
              value={filters.gender}
              searchable={false}
              popoverPosition="bottom-center"
              onChange={(value) =>
                setFilters((p) => ({
                  ...p,
                  gender: value as Filters["gender"],
                }))
              }
              options={genders.map((o) => ({
                value: o,
                label: o,
              }))}
              customInput={(isOpen) => (
                <Chip
                  label={filters.gender === "همه" ? "جنسیت" : filters.gender}
                  size={isMobile ? "small" : "large"}
                  filled={isOpen || filters.gender !== "همه"}
                  leftIcon={<ChevronDown className={chevronCn(isOpen)} />}
                />
              )}
            />
            <UiKitSelect
              value={filters.city}
              popoverPosition="bottom-right"
              searchable={false}
              onChange={(value) =>
                setFilters((p) => ({
                  ...p,
                  city: value as Filters["city"],
                }))
              }
              options={cityOptions.map((o) => ({
                value: o,
                label: o,
              }))}
              customInput={(isOpen) => (
                <Chip
                  label={filters.city === "همه" ? "شهر" : filters.city}
                  size={isMobile ? "small" : "large"}
                  filled={isOpen || filters.city !== "همه"}
                  leftIcon={<ChevronDown className={chevronCn(isOpen)} />}
                />
              )}
            />
          </div>
        )}
      </div>
      {!hasSearchOrFilters && (
        <div className="flex flex-wrap flex-col gap-4">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex flex-wrap justify-center gap-4">
              {row.map((item) => (
                <button
                  key={item.title}
                  onClick={() => {
                    setFilters((p) => ({
                      ...p,
                      category: [item.title],
                    }));
                  }}
                  className="md:w-60 overflow-hidden w-36 h-20 relative px-4 pb-6 md:pb-0 md:pt-3 bg-zinc-900 rounded-2xl flex items-center gap-4 md:gap-0 md:justify-between border border-transparent hover:border-red-900 cursor-pointer"
                >
                  <p className="text-nowrap text-sm md:text-base z-1">
                    {item.title}
                  </p>
                  <MoveLeft className="text-error-500 z-1" />
                  <Image
                    src={item.image}
                    width={90}
                    height={90}
                    alt={item.title}
                    className="absolute md:relative left-3 md:left-0 bottom-0 z-0 w-12.5 h-12.5 md:w-auto md:h-auto"
                  />
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      {results.length === 0 ? (
        <NotFoundSearch />
      ) : (
        <div className="grid gap-4 md:grid-cols-4">
          {hasSearchOrFilters &&
            results.map((a) => <ArtistCard key={a.id} artist={a} />)}
        </div>
      )}
      <div
        className="w-170 h-170 rounded-full absolute opacity-20 -bottom-44 -right-96 -z-1
        bg-radial-primary"
      />
      <div
        className="w-170 h-170 rounded-full absolute opacity-20 bottom-12 -left-96 -z-1
        bg-radial-primary"
      />
    </div>
  );
}

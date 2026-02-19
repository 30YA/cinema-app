"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export type WorksSliderItem = {
  id: string;
  title: string;
  year?: number;
};

export function WorksSlider({
  title,
  items,
  variant,
}: {
  title: string;
  items: WorksSliderItem[];
  variant: "photo" | "video";
}) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-zinc-100">{title}</h2>
        <div className="text-xs text-zinc-500">{items.length} مورد</div>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={12}
        slidesPerView={1.1}
        breakpoints={{
          640: { slidesPerView: 2.1 },
          1024: { slidesPerView: 3.1 },
        }}
        className="!pb-10"
      >
        {items.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="group h-full rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4">
              <div
                className={[
                  "mb-4 grid aspect-video place-items-center overflow-hidden rounded-xl",
                  variant === "photo"
                    ? "bg-gradient-to-br from-zinc-900 to-zinc-950"
                    : "bg-gradient-to-br from-red-600/25 to-zinc-950",
                ].join(" ")}
              >
                <div className="text-xs font-semibold text-zinc-200">
                  {variant === "photo" ? "نمونه تصویری" : "نمونه ویدیویی"}
                </div>
              </div>
              <div className="text-sm font-semibold text-zinc-100 group-hover:text-red-300">
                {item.title}
              </div>
              <div className="mt-2 text-xs text-zinc-500">
                {item.year ? `سال ${item.year}` : "بدون تاریخ"}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}


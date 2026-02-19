import { notFound } from "next/navigation";
import Link from "next/link";
import { artistsMock } from "@/lib/mock/artists";
import { WorksSlider } from "@/components/media/WorksSlider";

export default async function ArtistDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const artist = artistsMock.find((a) => a.id === id);

  if (!artist) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs text-zinc-500">صفحه جزئیات هنرمند</div>
          <h1 className="mt-1 text-2xl font-bold text-zinc-50">
            {artist.fullName}
          </h1>
        </div>
        <Link
          href="/artists"
          className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-4 py-2 text-sm font-semibold text-zinc-200 hover:bg-zinc-900"
        >
          بازگشت به جستجو
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5 md:col-span-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-zinc-100">
                اطلاعات کلی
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
            <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-red-600/15 text-base font-semibold text-red-300 ring-1 ring-red-600/30">
              {artist.fullName.slice(0, 1)}
            </div>
          </div>

          <div className="mt-6">
            <div className="text-xs text-zinc-500">مهارت‌ها</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {artist.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-zinc-900 px-3 py-1 text-xs text-zinc-200 ring-1 ring-zinc-800"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-red-600/10 p-4 ring-1 ring-red-600/20">
            <div className="text-sm font-semibold text-red-200">نکته</div>
            <div className="mt-2 text-sm leading-7 text-zinc-300">
              این صفحه نمونه‌ی UI است و فعلاً اطلاعات از mock data می‌آید.
            </div>
          </div>
        </section>

        <section className="space-y-4 md:col-span-2">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5">
            <h2 className="text-base font-semibold text-zinc-100">
              درباره هنرمند
            </h2>
            <p className="mt-3 text-sm leading-8 text-zinc-300">
              {artist.about}
            </p>
          </div>

          <WorksSlider
            title="نمونه‌کارهای تصویری"
            items={artist.photoWorks}
            variant="photo"
          />

          <WorksSlider
            title="نمونه‌کارهای ویدیویی"
            items={artist.videoWorks}
            variant="video"
          />
        </section>
      </div>
    </div>
  );
}


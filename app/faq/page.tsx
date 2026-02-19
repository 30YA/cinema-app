import { FaqClient } from "@/app/faq/FaqClient";

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-50">سوالات متداول</h1>
        <p className="mt-2 text-sm leading-7 text-zinc-400">
          سوالات رایج درباره نسخه فعلی «آرشیو هنرمندان». همه چیز در این نسخه روی
          Mock Data اجرا می‌شود.
        </p>
      </div>
      <FaqClient />
    </div>
  );
}


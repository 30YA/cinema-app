export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-50">درباره آرشیو هنرمندان</h1>
        <p className="mt-3 text-sm leading-8 text-zinc-300">
          این پروژه برای طراحی و پیاده‌سازی یک اپ وب جهت آرشیو هنرمندان حوزه سینما
          ساخته شده است. تمرکز اصلی روی تجربه کاربری، فیلترهای دقیق جستجو، و صفحه
          جزئیات هنرمند با نمونه‌کارهای تصویری و ویدیویی است.
        </p>
        <p className="mt-2 text-sm leading-8 text-zinc-400">
          در این مرحله، داده‌ها ساختگی هستند تا ساختار صفحات، ناوبری و تم گرافیکی
          (مشکی/قرمز) کامل شود. در فاز بعدی، اتصال به API، سیستم احراز هویت و
          پنل‌های مدیریتی اضافه خواهد شد.
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "ماموریت‌ها",
            desc: "ایجاد بستری متمرکز برای معرفی هنرمندان سینما، نمایش نمونه‌کارها و تسهیل ارتباط بین هنرمندان و پروژه‌ها.",
          },
          {
            title: "چشم‌اندازها",
            desc: "تبدیل شدن به مرجع قابل اعتماد برای جستجوی هنرمندان در سطح حرفه‌ای، با امکانات فیلتر و جستجوی پیشرفته.",
          },
          {
            title: "مسئولیت‌ها",
            desc: "حفظ حریم خصوصی کاربران، نمایش شفاف اطلاعات و فراهم کردن زیرساخت فنی پایدار برای توسعه آینده.",
          },
        ].map((x) => (
          <div
            key={x.title}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-6"
          >
            <div className="text-base font-semibold text-zinc-100">
              {x.title}
            </div>
            <div className="mt-3 text-sm leading-7 text-zinc-400">
              {x.desc}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}


export default function SupportPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-50">پشتیبانی</h1>
        <p className="mt-2 text-sm leading-7 text-zinc-400">
          در صورت بروز مشکل یا داشتن پیشنهاد، از یکی از روش‌های زیر با ما در ارتباط
          باشید. (در این نسخه همه چیز نمایشی است.)
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "پشتیبانی تلفنی",
            desc: "نمایشی • در نسخه واقعی، شماره تماس پشتیبانی قرار می‌گیرد.",
          },
          {
            title: "پشتیبانی ایمیلی",
            desc: "نمایشی • برای ارسال تیکت و دریافت پاسخ.",
          },
          {
            title: "پشتیبانی تلگرامی",
            desc: "نمایشی • برای ارتباط سریع‌تر در نسخه نهایی.",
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

      <section className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-950/40 p-6">
        <h2 className="text-base font-semibold text-zinc-100">
          فرم تماس با پشتیبانی
        </h2>
        <p className="mt-2 text-xs leading-7 text-zinc-500">
          این فرم فقط در سمت فرانت کار می‌کند و به هیچ API واقعی متصل نیست.
        </p>

        <form className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="md:col-span-1 flex flex-col gap-2 text-xs text-zinc-400">
            <span>نام و نام خانوادگی</span>
            <input
              className="h-11 rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 text-sm text-zinc-100 outline-none focus:border-red-600/40"
              placeholder="مثلاً: علی احمدی"
            />
          </label>
          <label className="md:col-span-1 flex flex-col gap-2 text-xs text-zinc-400">
            <span>ایمیل</span>
            <input
              className="h-11 rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 text-sm text-zinc-100 outline-none focus:border-red-600/40"
              placeholder="example@email.com"
            />
          </label>
          <label className="md:col-span-1 flex flex-col gap-2 text-xs text-zinc-400">
            <span>موضوع</span>
            <input
              className="h-11 rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 text-sm text-zinc-100 outline-none focus:border-red-600/40"
              placeholder="مثلاً: مشکل در مشاهده پروفایل هنرمند"
            />
          </label>
          <label className="md:col-span-2 flex flex-col gap-2 text-xs text-zinc-400">
            <span>توضیحات</span>
            <textarea
              rows={4}
              className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-red-600/40"
              placeholder="شرح مختصر مشکل یا درخواست خود را بنویسید..."
            />
          </label>

          <div className="md:col-span-2 flex items-center justify-between gap-3">
            <button
              type="button"
              className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-red-500"
            >
              ارسال (نمایشی)
            </button>
            <p className="text-xs text-zinc-500">
              ارسال این فرم فقط برای تست UI است و اطلاعاتی ذخیره نمی‌شود.
            </p>
          </div>
        </form>
      </section>
    </div>
  );
}


"use client";

import { useState } from "react";

type SectionId =
  | "overview"
  | "forms"
  | "requests"
  | "payments"
  | "support"
  | "logout";

const sections: { id: SectionId; label: string }[] = [
  { id: "overview", label: "اطلاعات نام کاربری" },
  { id: "forms", label: "لیست فرم‌ها" },
  { id: "requests", label: "درخواست‌های ارتباط با هنرمندان" },
  { id: "payments", label: "تاریخچه پرداخت‌ها" },
  { id: "support", label: "پشتیبانی" },
  { id: "logout", label: "خروج از حساب" },
];

export function ProfileClient() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [active, setActive] = useState<SectionId>("overview");

  if (!loggedIn) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-zinc-800 bg-zinc-950/40 p-8 text-center">
        <div className="text-lg font-semibold text-zinc-100">
          ورود (نمایشی)
        </div>
        <p className="mt-3 text-sm leading-7 text-zinc-400">
          در این نسخه، سیستم احراز هویت واقعی وجود ندارد. برای تست ساختار صفحه
          پروفایل، روی دکمه زیر کلیک کنید تا وارد حالت لاگین‌شده شوید.
        </p>
        <button
          type="button"
          onClick={() => setLoggedIn(true)}
          className="mt-6 rounded-2xl bg-red-600 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-red-500"
        >
          ورود آزمایشی
        </button>
      </div>
    );
  }

  const renderContent = () => {
    switch (active) {
      case "overview":
        return (
          <>
            <h2 className="text-base font-semibold text-zinc-100">
              اطلاعات نام کاربری
            </h2>
            <p className="mt-3 text-sm leading-8 text-zinc-300">
              این بخش نمایشی است و نشان می‌دهد در نسخه نهایی چه اطلاعاتی می‌تواند
              نمایش داده شود: نام کاربری، ایمیل، نقش کاربر و تنظیمات پایه.
            </p>
          </>
        );
      case "forms":
        return (
          <>
            <h2 className="text-base font-semibold text-zinc-100">
              لیست فرم‌ها
            </h2>
            <p className="mt-3 text-sm leading-8 text-zinc-300">
              اینجا می‌توان لیست فرم‌های ارسال‌شده برای همکاری با هنرمندان یا ثبت
              پروژه‌ها را نمایش داد. فعلاً داده‌ای متصل نیست.
            </p>
          </>
        );
      case "requests":
        return (
          <>
            <h2 className="text-base font-semibold text-zinc-100">
              درخواست‌های ارتباط با هنرمندان
            </h2>
            <p className="mt-3 text-sm leading-8 text-zinc-300">
              در نسخه اصلی، درخواست‌های ارسال‌شده برای هر هنرمند، وضعیت (در حال
              بررسی، پذیرفته شده و ...) و تاریخچه پیام‌ها اینجا نمایش داده خواهد
              شد.
            </p>
          </>
        );
      case "payments":
        return (
          <>
            <h2 className="text-base font-semibold text-zinc-100">
              تاریخچه پرداخت‌ها
            </h2>
            <p className="mt-3 text-sm leading-8 text-zinc-300">
              لیست تراکنش‌ها، فاکتورها و وضعیت پرداخت‌ها در این قسمت قرار می‌گیرد.
              فعلاً صرفاً اسکلت صفحه آماده است.
            </p>
          </>
        );
      case "support":
        return (
          <>
            <h2 className="text-base font-semibold text-zinc-100">
              پشتیبانی کاربر
            </h2>
            <p className="mt-3 text-sm leading-8 text-zinc-300">
              این بخش می‌تواند شامل تیکت‌های پشتیبانی کاربر، وضعیت آن‌ها و امکان
              ارسال پیام جدید باشد. برای UI کلی، می‌توانید به صفحه «پشتیبانی» هم
              رجوع کنید.
            </p>
          </>
        );
      case "logout":
        return (
          <>
            <h2 className="text-base font-semibold text-zinc-100">
              خروج از حساب (نمایشی)
            </h2>
            <p className="mt-3 text-sm leading-8 text-zinc-300">
              کلیک روی دکمه زیر شما را به حالت بدون لاگین برمی‌گرداند تا دوباره
              جریان ورود آزمایشی را تست کنید.
            </p>
            <button
              type="button"
              onClick={() => setLoggedIn(false)}
              className="mt-5 rounded-2xl border border-zinc-800 bg-zinc-950/40 px-5 py-3 text-sm font-semibold text-zinc-100 hover:bg-zinc-900"
            >
              خروج از حساب
            </button>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <aside className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5">
        <div className="mb-6">
          <div className="text-xs text-zinc-500">کاربر لاگین‌شده (نمایشی)</div>
          <div className="mt-1 text-sm font-semibold text-zinc-100">
            user@example.com
          </div>
        </div>
        <nav className="space-y-1 text-sm">
          {sections.map((s) => {
            const activeItem = s.id === active;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(s.id)}
                className={[
                  "flex w-full items-center justify-between rounded-xl px-3 py-2 text-right",
                  activeItem
                    ? "bg-red-600/15 text-red-300 ring-1 ring-red-600/30"
                    : "text-zinc-200 hover:bg-zinc-900",
                ].join(" ")}
              >
                <span>{s.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-6">
        {renderContent()}
      </section>
    </div>
  );
}


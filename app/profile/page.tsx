// import { ProfileClient } from "@/app/profile/ProfileClient";
import LoginForm from "@/components/login";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-50">پروفایل کاربر</h1>
        <p className="mt-2 text-sm leading-7 text-zinc-400">
          این صفحه در نسخه نهایی بعد از لاگین واقعی کاربر نمایش داده می‌شود. در
          این نسخه، می‌توانید با «ورود آزمایشی» ساختار سایدبار و محتوای وسط را
          تست کنید.
        </p>
      </div>
      {/* <ProfileClient /> */}
      {/* <LoginForm /> */}
    </div>
  );
}

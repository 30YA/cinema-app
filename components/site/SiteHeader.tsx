"use client";

import { Button } from "@dgshahr/ui-kit";
import { Menu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "خانه" },
  { href: "/artists", label: "جستجوی هنرمندان" },
  { href: "/support", label: "پشتیبانی" },
  { href: "/faq", label: "سوالات متداول" },
  { href: "/about", label: "درباره ما" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4">
        <div className="flex flex-1 items-center justify-start">
          {isOpen ? (
            <>
              <div className="lg:hidden text-zinc-300 rounded-xl bg-zinc-800/80 p-2 border border-zinc-700 backdrop-blur-xs">
                <X size={35} onClick={() => setIsOpen((prev) => !prev)} />
              </div>
              <div className="absolute top-full left-0 right-0 mt-2 flex flex-col gap-2 rounded-2xl border border-zinc-700 bg-zinc-900 p-4 mx-4 lg:hidden">
                {navItems.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={[
                        "rounded-xl px-4 py-2 text-sm transition-colors border border-transparent",
                        active
                          ? "bg-zinc-800 text-error-500!"
                          : "text-zinc-300 hover:bg-zinc-800/60 hover:border-zinc-700",
                      ].join(" ")}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="lg:hidden text-zinc-300 rounded-xl bg-zinc-800/80 p-2 border border-zinc-700 backdrop-blur-xs">
              <Menu
                size={35}
                onClick={() => setIsOpen((prev) => !prev)}
                className="cursor-pointer lg:hidden text-zinc-300"
              />
            </div>
          )}
        </div>
        <nav className="flex flex-1 items-center justify-center">
          <div className="hidden lg:flex items-center gap-2 rounded-full bg-zinc-800/80 p-2 border border-zinc-800 backdrop-blur-xs">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "rounded-full px-6 py-2 text-base transition-colors text-nowrap border border-transparent",
                    active
                      ? "bg-zinc-700 text-error-500!"
                      : "text-zinc-300 hover:bg-zinc-800/60 hover:border-zinc-700",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
        <div className="flex flex-1 items-center justify-end">
          <Button
            onClick={() => {
              router.push("/profile");
            }}
            size="small"
            rightIcon={<UserRound size={20} />}
            className="rounded-full!"
          >
            ورود / ثبت‌نام کاربر
          </Button>
        </div>
      </div>
    </header>
  );
}

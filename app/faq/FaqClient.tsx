"use client";

import { useState } from "react";
import { faqMock } from "@/lib/mock/faq";

export function FaqClient() {
  const [openId, setOpenId] = useState<string | null>(faqMock[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {faqMock.map((item) => {
        const open = item.id === openId;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/40"
          >
            <button
              type="button"
              onClick={() => setOpenId(open ? null : item.id)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-right"
            >
              <span className="text-sm font-semibold text-zinc-100">
                {item.question}
              </span>
              <span className="text-lg text-zinc-500">
                {open ? "−" : "+"}
              </span>
            </button>
            {open && (
              <div className="border-t border-zinc-800 px-4 py-3 text-sm leading-8 text-zinc-300">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}


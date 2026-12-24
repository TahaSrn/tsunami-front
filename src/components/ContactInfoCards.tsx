"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Settings = {
  phone?: string;
  mobile?: string;
  email?: string;
  address?: string;
};

export function ContactInfoCards() {
  const [s, setS] = useState<Settings>({});

  useEffect(() => {
    const loadSettings = () => { api<Settings>("/api/settings").then(setS).catch(() => {}); };
    loadSettings();
    window.addEventListener("club-settings-changed", loadSettings);
    return () => window.removeEventListener("club-settings-changed", loadSettings);
  }, []);

  return (
    <div className="space-y-5">
      <div className="card p-6">
        <h3 className="font-bold text-[#102033] mb-4">اطلاعات تماس</h3>
        <ul className="space-y-4 text-sm">
          <li className="flex gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.1 10a16 16 0 0 0 5.9 5.9l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"/></svg>
            </span>
            <div>
              <div className="font-semibold text-[#102033] mb-1">تلفن</div>
              <div className="text-[#6a7c8d]" dir="ltr">{s.phone || "021 - 4455 6677"}</div>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M10 18h4"/></svg>
            </span>
            <div>
              <div className="font-semibold text-[#102033] mb-1">موبایل</div>
              <div className="text-[#6a7c8d]" dir="ltr">{s.mobile || "0912 345 6789"}</div>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16v16H4z" fill="none" opacity="0"/><path d="M4 6h16v12H4z"/><path d="m22 6-10 7L2 6"/></svg>
            </span>
            <div>
              <div className="font-semibold text-[#102033] mb-1">ایمیل</div>
              <div className="text-[#6a7c8d]">{s.email || "info@tsunami-tkd.ir"}</div>
            </div>
          </li>
        </ul>
      </div>

      <div className="card p-6">
        <h3 className="font-bold text-[#102033] mb-4">ساعات پاسخ‌گویی</h3>
        <ul className="space-y-3 text-sm">
          <li className="flex justify-between gap-4 py-2 border-b border-[#eef2f6]"><span className="text-[#6a7c8d]">شنبه تا چهارشنبه</span><span className="font-semibold text-[#102033]">۱۶:۰۰ - ۲۱:۳۰</span></li>
          <li className="flex justify-between gap-4 py-2 border-b border-[#eef2f6]"><span className="text-[#6a7c8d]">پنجشنبه</span><span className="font-semibold text-[#102033]">۱۰:۰۰ - ۱۳:۰۰</span></li>
          <li className="flex justify-between gap-4 py-2"><span className="text-[#6a7c8d]">جمعه</span><span className="font-semibold text-[#e85d4a]">تعطیل</span></li>
        </ul>
      </div>

      <div className="rounded-2xl bg-[#0c223a] text-white p-6">
        <h3 className="font-bold mb-2">به جمع سونامی بپیوندید</h3>
        <p className="text-[#bfd3e2] text-sm leading-7">برای ثبت‌نام یا هماهنگی جلسه اول با ما تماس بگیرید یا از طریق پنل کاربری اقدام کنید.</p>
      </div>
    </div>
  );
}

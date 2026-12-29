"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Settings = {
  phone?: string;
  mobile?: string;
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

  const mobile = s.mobile || "0912 345 6789";
  const location = s.address?.trim() || "مازندران، نور";

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-[26px] border border-[#1c477d] bg-gradient-to-br from-[#0a2c5f] via-[#082d60] to-[#071f45] p-6 md:p-7 shadow-[0_18px_45px_rgba(0,8,18,0.35)]">
        <div className="pointer-events-none absolute -top-14 -left-10 h-36 w-36 rounded-full bg-[#1685e8]/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-16 -right-8 h-36 w-36 rounded-full bg-[#ff7900]/15 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-11 h-11 rounded-2xl border border-[#36a9ff]/35 bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
                <path d="M8 9h8M8 13h5" />
              </svg>
            </span>
            <div>
              <h3 className="font-extrabold text-[#ffffff] text-lg">راه‌های ارتباطی</h3>
              <p className="text-xs text-[#9fb4d4] mt-1">از هر راهی که راحت‌ترید با ما در تماس باشید.</p>
            </div>
          </div>

          <div className="space-y-3">
            <a
              href={`tel:${mobile.replace(/[^\d+]/g, "")}`}
              className="group flex items-center gap-4 rounded-2xl border border-[#1c477d]/80 bg-[#071a36]/70 p-4 transition-all duration-300 hover:border-[#36a9ff]/60 hover:bg-[#0b3268]"
            >
              <span className="w-11 h-11 rounded-xl bg-[#0e2f66] border border-[#2a5fa8] text-[#36a9ff] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <path d="M10 18h4" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-[#9fb4d4] mb-1">شماره تماس</span>
                <span className="block font-bold text-[#ffffff]" dir="ltr">{mobile}</span>
              </span>
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#7c94b8] transition-transform duration-300 group-hover:-translate-x-1 group-hover:text-[#36a9ff]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-[#1c477d]/80 bg-[#071a36]/70 p-4">
              <span className="w-11 h-11 rounded-xl bg-[#3a2410] border border-[#ff7900]/35 text-[#ff9633] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-[#9fb4d4] mb-1">موقعیت مکانی</span>
                <span className="block font-bold text-[#ffffff]">{location}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[26px] border border-[#ff7900]/30 bg-gradient-to-br from-[#ff8a1f] via-[#f06c00] to-[#c94f00] p-6 md:p-7 text-white shadow-[0_18px_45px_rgba(255,121,0,0.22)]">
        <div className="pointer-events-none absolute -top-12 -left-10 h-32 w-32 rounded-full bg-white/20 blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-10 -right-8 h-32 w-32 rounded-full bg-[#06152f]/25 blur-2xl" aria-hidden="true" />
        <svg className="pointer-events-none absolute bottom-0 left-0 w-full opacity-20" viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,40 C70,70 130,15 200,35 C270,55 330,15 400,30 L400,70 L0,70 Z" fill="#ffffff" />
        </svg>
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            شروع مسیر تکواندو
          </span>
          <h3 className="font-extrabold text-xl mb-2">به جمع سونامی بپیوندید</h3>
          <p className="text-sm leading-7 text-white/85 mb-5">برای ثبت‌نام یا هماهنگی جلسه اول با ما تماس بگیرید یا از طریق پنل کاربری اقدام کنید.</p>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-[#06152f] px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,0,0,0.2)] transition hover:bg-[#0b2a58]">
              ثبت‌نام در باشگاه
            </Link>
            <Link href="/classes" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/10">
              مشاهده کلاس‌ها
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

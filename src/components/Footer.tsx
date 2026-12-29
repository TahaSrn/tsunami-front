"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Settings = { phone?: string; mobile?: string; address?: string };

export function Footer() {
  const [settings, setSettings] = useState<Settings>({});
  useEffect(() => {
    const loadSettings = () => { api<Settings>("/api/settings").then(setSettings).catch(() => {}); };
    loadSettings();
    window.addEventListener("club-settings-changed", loadSettings);
    return () => window.removeEventListener("club-settings-changed", loadSettings);
  }, []);

  return (
    <footer className="bg-[#06152f] text-white mt-auto">
      <div className="container-page py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-5"><span className="relative w-12 h-12 shrink-0"><Image src="/s-logo.webp" alt="لوگوی باشگاه سونامی" fill className="object-contain" sizes="48px" /></span><div><div className="text-xl font-extrabold">سونامی</div><div className="text-[11px] text-[#9fb4d4] tracking-[0.18em]">TAEKWONDO CLUB</div></div></div>
          <p className="text-[#c5d2e5] leading-8 text-[0.92rem]">باشگاه تکواندو سونامی با هدف پرورش ورزشکاران توانمند، باانضباط و باافتخار در محیطی حرفه‌ای و امن فعالیت می‌کند.</p>
        </div>
        <div><h3 className="font-bold text-base mb-4 text-white">دسترسی سریع</h3><ul className="space-y-3 text-[#c5d2e5] text-[0.92rem]"><li><Link href="/">خانه</Link></li><li><Link href="/about">درباره ما</Link></li><li><Link href="/classes">کلاس‌ها</Link></li><li><Link href="/achievements">افتخارات</Link></li><li><Link href="/coaches">درباره استاد</Link></li><li><Link href="/contact">تماس با ما</Link></li></ul></div>
        <div><h3 className="font-bold text-base mb-4 text-white">برای ورزشکاران</h3><ul className="space-y-3 text-[#c5d2e5] text-[0.92rem]"><li><Link href="/register">ثبت‌نام در باشگاه</Link></li><li><Link href="/login">ورود به حساب کاربری</Link></li><li><Link href="/dashboard">پنل کاربری</Link></li><li><Link href="/dashboard/classes">ثبت‌نام در کلاس</Link></li></ul></div>
        <div>
          <h3 className="font-bold text-base mb-4 text-white">تماس با ما</h3>
          <ul className="space-y-3 text-[#c5d2e5] text-[0.92rem]">
            <li className="flex gap-3"><span className="text-[#ff7900] flex"><svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M10 18h4"/></svg></span><span dir="ltr">{settings.mobile || "0912 345 6789"}</span></li>
            <li className="flex gap-3"><span className="text-[#ff7900] flex"><svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span><span>{settings.address?.trim() || "مازندران، نور"}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10"><div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#9fb4d4]"><p>© ۱۴۰۵ باشگاه تکواندو سونامی. تمامی حقوق محفوظ است.</p><p className="text-[#7c94b8]">قدرت، انضباط، افتخار</p></div></div>
    </footer>
  );
}

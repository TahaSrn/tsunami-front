"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Settings = { phone?: string; mobile?: string; email?: string };

export function Footer() {
  const [settings, setSettings] = useState<Settings>({});
  useEffect(() => {
    const loadSettings = () => { api<Settings>("/api/settings").then(setSettings).catch(() => {}); };
    loadSettings();
    window.addEventListener("club-settings-changed", loadSettings);
    return () => window.removeEventListener("club-settings-changed", loadSettings);
  }, []);

  return (
    <footer className="bg-[#0c223a] text-white mt-auto">
      <div className="container-page py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-5"><span className="relative w-12 h-12 rounded-2xl overflow-hidden bg-white/10 ring-1 ring-white/15 shrink-0"><Image src="/sunamiLogo.png" alt="لوگوی باشگاه سونامی" fill className="object-contain p-1" sizes="48px" /></span><div><div className="text-xl font-extrabold">سونامی</div><div className="text-[11px] text-[#8fb3c9] tracking-[0.18em]">TAEKWONDO CLUB</div></div></div>
          <p className="text-[#b7cad8] leading-8 text-[0.92rem]">باشگاه تکواندو سونامی با هدف پرورش ورزشکاران توانمند، باانضباط و باافتخار در محیطی حرفه‌ای و امن فعالیت می‌کند.</p>
        </div>
        <div><h3 className="font-bold text-base mb-4 text-white">دسترسی سریع</h3><ul className="space-y-3 text-[#b7cad8] text-[0.92rem]"><li><Link href="/">خانه</Link></li><li><Link href="/about">درباره ما</Link></li><li><Link href="/classes">کلاس‌ها</Link></li><li><Link href="/achievements">افتخارات</Link></li><li><Link href="/coaches">درباره استاد</Link></li><li><Link href="/contact">تماس با ما</Link></li></ul></div>
        <div><h3 className="font-bold text-base mb-4 text-white">برای ورزشکاران</h3><ul className="space-y-3 text-[#b7cad8] text-[0.92rem]"><li><Link href="/register">ثبت‌نام در باشگاه</Link></li><li><Link href="/login">ورود به حساب کاربری</Link></li><li><Link href="/dashboard">پنل کاربری</Link></li><li><Link href="/dashboard/classes">ثبت‌نام در کلاس</Link></li></ul></div>
        <div>
          <h3 className="font-bold text-base mb-4 text-white">تماس با ما</h3>
          <ul className="space-y-3 text-[#b7cad8] text-[0.92rem]">
            <li className="flex gap-3"><span className="text-[#6dd3c7] flex"><svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.1 10a16 16 0 0 0 5.9 5.9l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"/></svg></span><span dir="ltr">{settings.phone || "021 - 4455 6677"}</span></li>
            <li className="flex gap-3"><span className="text-[#6dd3c7] flex"><svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M10 18h4"/></svg></span><span dir="ltr">{settings.mobile || "0912 345 6789"}</span></li>
            <li className="flex gap-3"><span className="text-[#6dd3c7] flex"><svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg></span><span>{settings.email || "info@tsunami-tkd.ir"}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10"><div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#8fa6b8]"><p>© ۱۴۰۵ باشگاه تکواندو سونامی. تمامی حقوق محفوظ است.</p><p className="text-[#6f8a9e]">قدرت، انضباط، افتخار</p></div></div>
    </footer>
  );
}

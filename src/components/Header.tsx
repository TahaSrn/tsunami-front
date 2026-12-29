"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useAuth, resolveMediaUrl } from "@/lib/auth";

const navLinks = [
  { href: "/", label: "خانه", hint: "صفحه اصلی", icon: (<svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>) },
  { href: "/about", label: "درباره ما", hint: "آشنایی با سونامی", icon: (<svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7h.01M11 11h1v5h1"/></svg>) },
  { href: "/classes", label: "کلاس‌ها", hint: "برنامه و شهریه", icon: (<svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/><circle cx="18" cy="17" r="2"/></svg>) },
  { href: "/achievements", label: "افتخارات", hint: "مدال‌ها و افتخارات", icon: (<svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 8H5a2 2 0 0 1-2-2V5h4"/><path d="M17 8h2a2 2 0 0 0 2-2V5h-4"/></svg>) },
  { href: "/coaches", label: "درباره استاد", hint: "نسترن احمدی", icon: (<svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z"/><path d="M4 21v-1a7 7 0 0 1 14 0v1"/><path d="m16 8 1.5 1.5L20 7"/></svg>) },
  { href: "/contact", label: "تماس با ما", hint: "راه‌های ارتباطی", icon: (<svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.1 10a16 16 0 0 0 5.9 5.9l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"/></svg>) },
];

const profileIcon = (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
  </svg>
);
const dashboardIcon = (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);
const logoutIcon = (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" />
  </svg>
);

export function Header() {
  const { user, ready, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [canPortal, setCanPortal] = useState(false);

  const profileHref = user?.role === "admin" ? "/admin" : "/dashboard";
  const isProfile = pathname === profileHref;
  const panelActive = pathname.startsWith("/dashboard") || (user?.role === "admin" && (pathname === "/admin" || pathname.startsWith("/admin/")));

  useEffect(() => { setCanPortal(true); }, []);

  useEffect(() => {
    if (open) {
      setMounted(true);
      document.body.style.overflow = "hidden";
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      return () => cancelAnimationFrame(raf);
    } else {
      setVisible(false);
      document.body.style.overflow = "";
      const t = setTimeout(() => setMounted(false), 320);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => () => { document.body.style.overflow = ""; }, []);
  useEffect(() => { setOpen(false); }, [pathname]);

  const close = () => setOpen(false);

  const drawer = mounted ? (
    <div className="lg:hidden fixed inset-0 z-[100]" id="mobile-menu" role="dialog" aria-modal="true">
      <button
        aria-label="بستن منو"
        className={`absolute inset-0 bg-[#030d1f]/50 backdrop-blur-[3px] transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={close}
      />
      <div
        className={`absolute top-0 right-0 h-[100dvh] w-[65vw] max-w-[360px] min-w-[280px] bg-[#071a36] shadow-2xl shadow-black/20 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${visible ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="relative overflow-hidden p-5 pb-6 bg-[#06152f] text-white shrink-0">
          <div className="absolute -top-10 -left-10 w-32 h-32 rounded-full bg-[#1685e8]/25 blur-2xl" aria-hidden="true" />
          <div className="flex items-center justify-between relative">
            <div className="flex items-center gap-3">
              <span className="relative w-12 h-12 shrink-0">
                <Image src="/s-logo.webp" alt="لوگوی سونامی" fill className="object-contain" sizes="48px" />
              </span>
              <div>
                <div className="font-extrabold text-lg leading-none">سونامی</div>
                <div className="text-[10px] text-[#bfe0ff] tracking-[0.18em] mt-1.5">TAEKWONDO CLUB</div>
              </div>
            </div>
            <button onClick={close} className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/20 transition-colors" aria-label="بستن">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>
            </button>
          </div>
          <p className="relative mt-4 text-sm text-[#c5d2e5]">منوی باشگاه تکواندو سونامی</p>
        </div>

        <nav className="p-4 flex flex-col gap-2 flex-1 overflow-y-auto" aria-label="منوی موبایل">
          {navLinks.map((l, i) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                className={`group flex items-center gap-4 px-4 py-3.5 rounded-2xl border transition-all duration-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"} ${
                  active
                    ? "bg-[#0e2f66] border-[#1c477d] text-[#7cc0ff] shadow-sm"
                    : "bg-[#082d60] border-[#1c477d] text-[#dce5f1] hover:border-[#1c477d] hover:bg-[#071a36]"
                }`}
                style={{ transitionDelay: visible ? `${70 + i * 45}ms` : "0ms" }}
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${active ? "bg-[#1255b5] text-white" : "bg-[#0b3a78] text-[#8ea6c8] group-hover:bg-[#0b3a78] group-hover:text-[#ff7900]"}`}>
                  {l.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-[0.95rem]">{l.label}</span>
                  <span className={`block text-[11px] mt-0.5 ${active ? "text-[#7cc0ff]" : "text-[#8ea6c8]"}`}>{l.hint}</span>
                </span>
                <svg viewBox="0 0 24 24" className={`w-4 h-4 shrink-0 ${active ? "text-[#8fc7ff]" : "text-[#7c94b8]"}`} fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m15 18-6-6 6-6"/></svg>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#1c477d] bg-[#071a36] shrink-0">
          {!ready ? null : user ? (
            <div className="space-y-2">
              <div className="flex items-center gap-3 px-3 py-2 mb-2">
                <span className="w-10 h-10 rounded-full bg-[#1255b5] text-white flex items-center justify-center text-sm font-extrabold overflow-hidden">
                  {user.avatar ? <Image src={resolveMediaUrl(user.avatar)} alt="" width={40} height={40} sizes="40px" className="w-full h-full object-cover" /> : user.name.slice(0, 1)}
                </span>
                <div className="min-w-0">
                  <div className="font-bold text-[#ffffff] text-sm truncate">{user.name}</div>
                  <div className="text-[11px] text-[#9fb4d4]" dir="ltr">{user.phone}</div>
                </div>
              </div>
              <Link
                href="/dashboard"
                onClick={close}
                aria-current={panelActive ? "page" : undefined}
                className={`btn-secondary !w-full !rounded-xl ${panelActive ? "!bg-[#1255b5] !border-[#2a5fa8] !text-white hover:!bg-[#0e4a9e] hover:!text-white" : ""}`}
              >
                {dashboardIcon}
                <span>پنل کاربری</span>
              </Link>
              <button onClick={() => { logout(); close(); router.replace("/"); router.refresh(); }} className="btn-secondary !w-full !rounded-xl !text-[#ff7468]">
                {logoutIcon}
                <span>خروج از حساب</span>
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link href="/login" onClick={close} className="btn-secondary !flex-1 !rounded-xl">ورود</Link>
              <Link href="/register" onClick={close} className="btn-primary !flex-1 !rounded-xl !shadow-none">ثبت‌نام</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <header className="sticky top-0 z-50 bg-[#071a36]/95 backdrop-blur-md border-b border-[#1c477d]">
      <div className="container-page flex items-center justify-between h-[80px] gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 group" aria-label="باشگاه تکواندو سونامی">
          <span className="relative w-12 h-12 lg:w-14 lg:h-14 shrink-0">
            <Image src="/s-logo.webp" alt="لوگوی باشگاه سونامی" fill className="object-contain" sizes="(max-width: 1024px) 48px, 56px" preload fetchPriority="high" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[1.4rem] lg:text-[1.55rem] font-extrabold text-[#ffffff] tracking-tight">سونامی</span>
            <span className="text-[0.68rem] font-semibold text-[#36a9ff] tracking-[0.18em] mt-1.5">TAEKWONDO CLUB</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="ناوبری اصلی">
          {navLinks.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-[0.9rem] font-semibold transition-colors ${active ? "text-white bg-[#1255b5]" : "text-[#c5d2e5] hover:text-[#ffffff] hover:bg-[#0b3a78]"}`}>
                <span className={active ? "text-white" : "text-[#8ea6c8]"}>{l.icon}</span>
                <span>{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {!ready ? (
            <div className="w-28 h-10 rounded-xl bg-[#0b3a78] animate-pulse" />
          ) : user ? (
            <div className="flex items-center gap-2">
              <Link
                href={profileHref}
                title="مشاهده پنل کاربری"
                aria-label="پروفایل من"
                className={`inline-flex items-center gap-2.5 px-3 py-2 rounded-xl text-[0.88rem] font-bold transition-colors ${isProfile ? "bg-[#1255b5] text-white" : "bg-[#0e2f66] text-[#7cc0ff] hover:bg-[#163e7a]"}`}
              >
                <span className="w-8 h-8 rounded-full bg-[#1255b5] text-white flex items-center justify-center text-xs font-extrabold overflow-hidden ring-2 ring-white/70 shrink-0">
                  {user.avatar ? <Image src={resolveMediaUrl(user.avatar)} alt="" width={32} height={32} sizes="32px" className="w-full h-full object-cover" /> : user.name.slice(0, 1)}
                </span>
                <span>پروفایل من</span>
                {profileIcon}
              </Link>
              <button onClick={() => { logout(); router.replace("/"); router.refresh(); }} className="btn-ghost text-[0.85rem] px-3" title="خروج از حساب">
                {logoutIcon}
                <span>خروج</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="btn-ghost">ورود</Link>
              <Link href="/register" className="btn-primary !py-2.5 !px-5 !text-[0.9rem] !rounded-xl !shadow-none">ثبت‌نام</Link>
            </div>
          )}
        </div>

        <button className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#2a5fa8] text-[#ffffff] bg-[#082d60] hover:bg-[#071a36] transition-colors" onClick={() => setOpen(true)} aria-label="باز کردن منو" aria-expanded={open} aria-controls="mobile-menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>

      {canPortal ? createPortal(drawer, document.body) : drawer}
    </header>
  );
}


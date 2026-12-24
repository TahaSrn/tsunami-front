"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth, resolveMediaUrl } from "@/lib/auth";

const items = [
  { href: "/dashboard", label: "نمای کلی", icon: (<svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>) },
  { href: "/dashboard/profile", label: "پروفایل من", icon: (<svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>) },
  { href: "/dashboard/classes", label: "کلاس‌های من", icon: (<svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>) },
  { href: "/dashboard/payments", label: "پرداخت و شهریه", icon: (<svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>) },
];

export function DashboardShell({ title, subtitle, children }: { title: React.ReactNode; subtitle?: string; children: React.ReactNode }) {
  const { user, ready, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (ready && !user) router.replace("/login");
    if (ready && user?.role === "admin") router.replace("/admin");
  }, [ready, user, router]);

  if (!ready) {
    return (
      <main className="flex-1 bg-[#f7f8fa] py-10">
        <div className="container-page">
          <div className="card p-10 text-center text-[#6a7c8d]">در حال بارگذاری...</div>
        </div>
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="flex-1 bg-[#f7f8fa] py-8 md:py-10">
      <div className="container-page">
        <div className="grid lg:grid-cols-[280px_1fr] gap-6 items-start">
          <aside className="card p-5 lg:sticky lg:top-[92px]">
            <div className="flex items-center gap-3 pb-5 border-b border-[#edf1f5] mb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center text-xl font-extrabold overflow-hidden shrink-0">
                {user.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={resolveMediaUrl(user.avatar)} alt="عکس پروفایل" className="w-full h-full object-cover" />
                ) : (
                  user.name.slice(0, 1)
                )}
              </div>
              <div className="min-w-0">
                <div className="font-bold text-[#102033] truncate">{user.name}</div>
                <div className="text-xs text-[#7a8a99] mt-1 truncate" dir="ltr">{user.phone}</div>
              </div>
            </div>

            <nav className="flex flex-col gap-1">
              {items.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-[0.92rem] font-semibold transition-colors ${
                      active ? "bg-[#0c223a] text-white" : "text-[#4a5e70] hover:bg-[#f4f7f9] hover:text-[#102033]"
                    }`}
                  >
                    <span className={active ? "text-[#6dd3c7]" : "text-[#7a8fa1]"}>{item.icon}</span>
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 pt-4 border-t border-[#edf1f5]">
              <button
                onClick={() => { logout(); router.push("/"); }}
                className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-[0.92rem] font-semibold text-[#c94a3a] hover:bg-[#fdecea] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>
                خروج از حساب
              </button>
            </div>
          </aside>

          <section className="min-w-0">
            <div className="mb-6">
              <h1 className="text-2xl md:text-[1.7rem] font-extrabold text-[#0c223a]">{title}</h1>
              {subtitle && <p className="text-[#6a7c8d] mt-2">{subtitle}</p>}
            </div>
            {children}
          </section>
        </div>
      </div>
    </main>
  );
}

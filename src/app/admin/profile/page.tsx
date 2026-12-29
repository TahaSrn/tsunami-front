"use client";

import Image from "next/image";
import Link from "next/link";
import { resolveMediaUrl, useAuth } from "@/lib/auth";
import { ProfileEditor } from "@/components/ProfileEditor";

export default function AdminProfilePage() {
  const { user, ready } = useAuth();

  if (!ready) return <main className="container-page py-12 text-center text-[#c5d2e5]">در حال بارگذاری...</main>;
  if (!user || user.role !== "admin") {
    return (
      <main className="container-page py-12 text-center">
        <div className="card p-10">
          <h1 className="font-bold text-xl mb-3">دسترسی مدیر لازم است</h1>
          <Link className="btn-primary" href="/login">ورود به حساب</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-[#06152f] py-7 md:py-10">
      <div className="container-page max-w-4xl">
        <header className="relative overflow-hidden rounded-[24px] bg-gradient-to-l from-[#06152f] via-[#08244f] to-[#082044] text-white p-6 md:p-8 mb-6 shadow-[0_18px_45px_rgba(0,8,18,0.45)]">
          <div className="absolute -top-16 -right-12 w-56 h-56 rounded-full bg-[#1685e8]/25 blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 ring-1 ring-white/20 flex items-center justify-center text-2xl font-extrabold overflow-hidden shrink-0">
                {user.avatar ? <Image src={resolveMediaUrl(user.avatar)} alt={user.name} width={56} height={56} sizes="56px" className="w-full h-full object-cover" /> : user.name.slice(0, 1)}
              </div>
              <div>
                <p className="text-xs font-bold text-[#bfe0ff] mb-1">پروفایل مدیر باشگاه</p>
                <h1 className="text-2xl font-extrabold leading-tight">سلام {user.name}</h1>
                <p className="text-sm text-[#c5d2e5] mt-1">نام، اطلاعات فردی، عکس پروفایل و رمز عبور خود را ویرایش کنید.</p>
              </div>
            </div>
            <Link href="/admin" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors shrink-0">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              بازگشت به پنل مدیریت
            </Link>
          </div>
        </header>
        <ProfileEditor redirectTo="/admin" />
      </div>
    </main>
  );
}
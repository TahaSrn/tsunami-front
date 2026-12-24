"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth, formatToman } from "@/lib/auth";
import { DashboardShell } from "@/components/DashboardShell";
import { api } from "@/lib/api";
import type { ClassItem } from "@/lib/data";

export default function DashboardClassesPage() {
  const { user, enrollments, enrollClass, unenrollClass, refresh } = useAuth();
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const loadClasses = async () => {
    try {
      const data = await api<ClassItem[]>("/api/classes");
      setClasses(data);
    } catch {
      // keep empty
    }
  };

  useEffect(() => {
    loadClasses();
  }, []);

  if (!user) return <DashboardShell title="کلاس‌های من"><div /></DashboardShell>;

  const myIds = new Set(enrollments.filter((e) => e.userId === user.id).map((e) => e.classId));
  const myClasses = classes.filter((c) => myIds.has(c.id));

  const handleEnroll = async (classId: string, title: string) => {
    setLoadingId(classId);
    const res = await enrollClass(classId);
    setLoadingId(null);
    if (!res.ok) toast.error(res.error || "خطا در ثبت‌نام.");
    else {
      toast.success(`ثبت‌نام شما در «${title}» با موفقیت انجام شد.`);
      loadClasses();
    }
  };

  const handleUnenroll = async (classId: string, title: string) => {
    setLoadingId(classId);
    await unenrollClass(classId);
    setLoadingId(null);
    toast.success(`ثبت‌نام شما در «${title}» لغو شد.`);
    loadClasses();
    refresh();
  };

  return (
    <DashboardShell title="کلاس‌های من" subtitle="از بین کلاس‌های فعال ثبت‌نام کنید و وضعیت کلاس‌های خود را ببینید.">
      <div className="card p-6 mb-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="font-bold text-[#102033] text-lg">کلاس‌های ثبت‌نام‌شده شما</h2>
          <span className="bg-[#e6f7f5] text-[#1a7a70] px-3 py-1 rounded-full text-sm font-bold">
            {myClasses.length.toLocaleString("fa-IR")} کلاس
          </span>
        </div>
        {myClasses.length === 0 ? (
          <p className="text-[#6a7c8d] text-sm">هنوز در هیچ کلاسی ثبت‌نام نکرده‌اید. از لیست زیر انتخاب کنید.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {myClasses.map((c) => (
              <span key={c.id} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f6f9fb] border border-[#e6ecef] text-sm">
                <span className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                <span className="font-semibold text-[#24384a]">{c.title}</span>
                <span className="text-[#7a8a99]">({c.days})</span>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {classes.map((c) => {
          const joined = myIds.has(c.id);
          const remaining = c.remaining ?? Math.max(0, c.capacity - (c.enrolledCount ?? c.enrolled ?? 0));
          const full = remaining <= 0;
          const busy = loadingId === c.id;
          return (
            <div key={c.id} className={`card p-6 flex flex-col relative overflow-hidden ${joined ? "ring-2 ring-[#1a9e8f]/30" : ""}`}>
              <div className="absolute top-0 right-0 left-0 h-1.5" style={{ background: c.color }} />
              <div className="flex items-start justify-between gap-4 mb-3 pt-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-extrabold text-[#102033] text-[1.1rem]">{c.title}</h3>
                    {joined && <span className="bg-[#e9f9f1] text-[#1a8a5c] text-[11px] font-bold px-2 py-0.5 rounded-full">ثبت‌نام شده</span>}
                  </div>
                  <p className="text-sm text-[#6a7c8d]">{c.ageRange} • {c.level}</p>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-full text-xs font-bold" style={{ background: `${c.color}18`, color: c.color }}>
                  {formatToman(c.price).replace(" تومان", "")} <span className="font-medium">ت</span>
                </span>
              </div>

              <p className="text-[#5f7182] text-sm leading-7 mb-4">{c.description}</p>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-5">
                <div className="text-[#6a7c8d]"><span className="text-[#9aa8b6]">مربی:</span> <span className="font-semibold text-[#344a5e]">{c.coach}</span></div>
                <div className="text-[#6a7c8d]"><span className="text-[#9aa8b6]">روزها:</span> <span className="font-semibold text-[#344a5e]">{c.days}</span></div>
                <div className="text-[#6a7c8d]"><span className="text-[#9aa8b6]">ساعت:</span> <span className="font-semibold text-[#344a5e]">{c.time}</span></div>
                <div className="text-[#6a7c8d]">
                  <span className="text-[#9aa8b6]">ظرفیت:</span>{" "}
                  <span className={`font-semibold ${remaining <= 3 ? "text-[#d97706]" : "text-[#344a5e]"}`}>
                    {remaining.toLocaleString("fa-IR")} نفر باقی‌مانده
                  </span>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-[#edf1f5] flex items-center justify-between gap-4">
                <div className="text-xs text-[#7a8a99]">شهریه ماهانه: <span className="font-bold text-[#102033] text-sm">{formatToman(c.price)}</span></div>
                {joined ? (
                  <button onClick={() => handleUnenroll(c.id, c.title)} disabled={busy} className="px-4 py-2.5 rounded-xl text-sm font-bold border border-[#f1cfc9] text-[#d45444] bg-[#fff7f6] hover:bg-[#fdecea] transition-colors disabled:opacity-60">
                    {busy ? "..." : "لغو ثبت‌نام"}
                  </button>
                ) : (
                  <button
                    onClick={() => handleEnroll(c.id, c.title)}
                    disabled={full || busy}
                    className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none disabled:!bg-[#cfd8e1] disabled:!text-[#7a8a99]"
                  >
                    {busy ? "..." : full ? "ظرفیت تکمیل" : "ثبت‌نام در کلاس"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </DashboardShell>
  );
}
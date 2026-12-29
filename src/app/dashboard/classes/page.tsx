"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useAuth, formatToman } from "@/lib/auth";
import { DashboardShell } from "@/components/DashboardShell";
import { api } from "@/lib/api";
import type { ClassItem } from "@/lib/data";

export default function DashboardClassesPage() {
  const { user, enrollments, enrollClass, unenrollClass, refresh } = useAuth();
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const busyRef = useRef(false);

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

  const status = user.registrationStatus || "incomplete";
  const approved = user.role === "admin" || status === "approved";
  const myIds = new Set(enrollments.filter((e) => e.userId === user.id).map((e) => e.classId));
  const myClasses = classes.filter((c) => myIds.has(c.id));

  const handleEnroll = async (classId: string, title: string) => {
    if (busyRef.current) return;
    if (!approved) {
      toast.error(status === "rejected" ? "ثبت‌نام شما رد شده است؛ لطفاً پروفایل را اصلاح کنید." : "تا زمان تأیید ادمین نمی‌توانید در کلاس ثبت‌نام کنید.");
      return;
    }
    busyRef.current = true;
    setLoadingId(classId);
    try {
      const res = await enrollClass(classId);
      if (!res.ok) toast.error(res.error || "خطا در ثبت‌نام.");
      else {
        toast.success(`ثبت‌نام شما در «${title}» با موفقیت انجام شد.`);
        loadClasses();
      }
    } finally {
      busyRef.current = false;
      setLoadingId(null);
    }
  };

  const handleUnenroll = async (classId: string, title: string) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setLoadingId(classId);
    try {
      await unenrollClass(classId);
      toast.success(`ثبت‌نام شما در «${title}» لغو شد.`);
      loadClasses();
      refresh();
    } finally {
      busyRef.current = false;
      setLoadingId(null);
    }
  };

  return (
    <DashboardShell title="کلاس‌های من" subtitle="از بین کلاس‌های فعال ثبت‌نام کنید و وضعیت کلاس‌های خود را ببینید.">
      {!approved && (
        <div className="card p-5 md:p-6 mb-6 border-r-4 border-r-[#f0b429] bg-[#2a2110] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-extrabold text-[#ffffff]">
              {status === "pending" ? "ثبت‌نام شما در انتظار تأیید ادمین است" : status === "rejected" ? "ثبت‌نام شما رد شده است" : "ابتدا پروفایل خود را تکمیل کنید"}
            </h2>
            <p className="text-sm text-[#c5d2e5] leading-7 mt-1">
              {status === "pending"
                ? "پس از تأیید ادمین می‌توانید در کلاس‌ها ثبت‌نام کنید."
                : `${user.rejectionReason || "پرونده شامل اطلاعات فردی، بیمه ورزشی، نامه پزشکی و تعهدنامه برای بررسی ادمین ارسال شود."}`}
            </p>
          </div>
          <Link href="/dashboard/profile" className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none shrink-0">پروفایل من</Link>
        </div>
      )}

      <div className="card p-6 mb-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="font-bold text-[#ffffff] text-lg">کلاس‌های ثبت‌نام‌شده شما</h2>
          <span className="bg-[#0e2f66] text-[#7cc0ff] px-3 py-1 rounded-full text-sm font-bold">
            {myClasses.length.toLocaleString("fa-IR")} کلاس
          </span>
        </div>
        {myClasses.length === 0 ? (
          <p className="text-[#c5d2e5] text-sm">هنوز در هیچ کلاسی ثبت‌نام نکرده‌اید. از لیست زیر انتخاب کنید.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {myClasses.map((c) => (
              <span key={c.id} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#071a36] border border-[#1c477d] text-sm">
                <span className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                <span className="font-semibold text-[#ffffff]">{c.title}</span>
                <span className="text-[#9fb4d4]">({c.days})</span>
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
            <div key={c.id} className={`card p-6 flex flex-col relative overflow-hidden ${joined ? "ring-2 ring-[#36a9ff]/40" : ""}`}>
              <div className="absolute top-0 right-0 left-0 h-1.5" style={{ background: c.color }} />
              <div className="flex items-start justify-between gap-4 mb-3 pt-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-extrabold text-[#ffffff] text-[1.1rem]">{c.title}</h3>
                    {joined && <span className="bg-[#0f3326] text-[#42d68f] text-[11px] font-bold px-2 py-0.5 rounded-full">ثبت‌نام شده</span>}
                  </div>
                  <p className="text-sm text-[#c5d2e5]">{c.ageRange} • {c.level}</p>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-full text-xs font-bold" style={{ background: `${c.color}18`, color: c.color }}>
                  {formatToman(c.price).replace(" تومان", "")} <span className="font-medium">ت</span>
                </span>
              </div>

              <p className="text-[#c5d2e5] text-sm leading-7 mb-4">{c.description}</p>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-5">
                <div className="text-[#c5d2e5]"><span className="text-[#7c94b8]">مربی:</span> <span className="font-semibold text-[#dce5f1]">{c.coach}</span></div>
                <div className="text-[#c5d2e5]"><span className="text-[#7c94b8]">روزها:</span> <span className="font-semibold text-[#dce5f1]">{c.days}</span></div>
                <div className="text-[#c5d2e5]"><span className="text-[#7c94b8]">ساعت:</span> <span className="font-semibold text-[#dce5f1]">{c.time}</span></div>
                <div className="text-[#c5d2e5]">
                  <span className="text-[#7c94b8]">ظرفیت:</span>{" "}
                  <span className={`font-semibold ${remaining <= 3 ? "text-[#f5a623]" : "text-[#dce5f1]"}`}>
                    {remaining.toLocaleString("fa-IR")} نفر باقی‌مانده
                  </span>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-[#153c75] flex items-center justify-between gap-4">
                <div className="text-xs text-[#9fb4d4]">{c.feeType === "session" ? "شهریه هر جلسه" : "شهریه ماهانه"}: <span className="font-bold text-[#ffffff] text-sm">{formatToman(c.price)}</span></div>
                {joined ? (
                  <button onClick={() => handleUnenroll(c.id, c.title)} disabled={loadingId !== null} className="px-4 py-2.5 rounded-xl text-sm font-bold border border-[#5a2c2b] text-[#ff7468] bg-[#2e1a1c] hover:bg-[#3a1f20] transition-colors disabled:opacity-60">
                    {busy ? "..." : "لغو ثبت‌نام"}
                  </button>
                ) : (
                  <button
                    onClick={() => handleEnroll(c.id, c.title)}
                    disabled={full || loadingId !== null || !approved}
                    className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none disabled:!bg-[#1a3358] disabled:!text-[#9fb4d4]"
                  >
                    {busy ? "..." : full ? "ظرفیت تکمیل" : !approved ? "در انتظار تأیید ادمین" : "ثبت‌نام در کلاس"}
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
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth, formatToman, formatDate } from "@/lib/auth";
import { DashboardShell } from "@/components/DashboardShell";
import { FeeCalendar } from "@/components/FeeCalendar";
import { api } from "@/lib/api";
import type { ClassItem } from "@/lib/data";

export default function DashboardPage() {
  const { user, enrollments, payments } = useAuth();
  const [classes, setClasses] = useState<ClassItem[]>([]);

  useEffect(() => {
    api<ClassItem[]>("/api/classes").then(setClasses).catch(() => {});
  }, []);

  if (!user) {
    return <DashboardShell title="پنل کاربری"><div /></DashboardShell>;
  }

  const myEnrollments = enrollments.filter((e) => e.userId === user.id);
  const myPayments = payments.filter((p) => p.userId === user.id);
  const pending = myPayments.filter((p) => p.status === "pending").length;

  const profileChecks = [user.name, user.phone, user.nationalId, user.birthDate, user.gender, user.belt, user.emergencyContact, user.address, user.insurancePhoto, user.medicalLetterPhoto, user.agreementAccepted];
  const status = user.registrationStatus || "incomplete";
  const rawScore = Math.round((profileChecks.filter(Boolean).length / profileChecks.length) * 100);
  const profileScore = user.role === "admin" || status === "approved" ? rawScore : Math.min(rawScore, 99);

  return (
    <DashboardShell title={<span className="inline-flex items-center gap-2.5">سلام {user.name.split(" ")[0]} <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#ff7900]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.9 4.8L19 9.7l-4.1 3.4 1.3 5.2L12 15.6 7.8 18.3l1.3-5.2L5 9.7l5.1-1.9L12 3z"/><path d="M5 3v3M3.5 4.5h3M19 17v3M17.5 18.5h3"/></svg></span>} subtitle="خلاصه وضعیت حساب و فعالیت‌های شما را اینجا ببینید.">
      {user.role !== "admin" && status !== "approved" && (
        <div className={`card p-5 md:p-6 mb-6 border-r-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          status === "rejected" ? "border-r-[#ff7468] bg-[#2e1a1c]" : status === "pending" ? "border-r-[#f0b429] bg-[#2a2110]" : "border-r-[#36a9ff] bg-[#0b3268]"
        }`}>
          <div>
            <h2 className="font-extrabold text-[#ffffff]">
              {status === "pending" ? "درخواست ثبت‌نام شما در انتظار تأیید ادمین است" : status === "rejected" ? "ثبت‌نام شما رد شده است" : "برای ثبت‌نام در کلاس، پروفایل خود را تکمیل کنید"}
            </h2>
            <p className="text-sm text-[#c5d2e5] leading-7 mt-1">
              {status === "pending"
                ? "تا زمانی که ادمین پرونده شما را تأیید نکند، امکان ثبت‌نام در کلاس وجود ندارد."
                : "دلیل رد درخواست در بخش «پیام ادمین» بالای پنل نمایش داده شده است. لطفاً اطلاعات یا مدارک خود را اصلاح و دوباره ارسال کنید."}
            </p>
          </div>
          <Link href="/dashboard/profile" className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none shrink-0">
            {status === "pending" ? "مشاهده پروفایل" : "تکمیل پروفایل"}
          </Link>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="card p-3.5 sm:p-5 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
            <Link href="/dashboard/profile" className="text-xs sm:text-sm font-semibold text-[#c5d2e5] hover:text-[#ff7900]">تکمیل پروفایل</Link>
            <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-[#ffffff]">{profileScore.toLocaleString("fa-IR")}%</div>
          <div className="mt-2.5 sm:mt-3 h-2 bg-[#153c75] rounded-full overflow-hidden">
            <div className="h-full bg-[#ff7900] rounded-full" style={{ width: `${profileScore}%` }} />
          </div>
        </div>

        <div className="card p-3.5 sm:p-5 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
            <span className="text-xs sm:text-sm font-semibold text-[#c5d2e5]">کلاس‌های ثبت‌نام‌شده</span>
            <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#0e2f66] text-[#1685e8] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-[#ffffff]">{myEnrollments.length.toLocaleString("fa-IR")}</div>
          <p className="text-[11px] sm:text-xs text-[#9fb4d4] mt-2">کلاس فعال</p>
        </div>

        <div className="card p-3.5 sm:p-5 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
            <span className="text-xs sm:text-sm font-semibold text-[#c5d2e5]">پرداخت‌های در انتظار</span>
            <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#33290f] text-[#f0b429] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-[#ffffff]">{pending.toLocaleString("fa-IR")}</div>
          <p className="text-[11px] sm:text-xs text-[#9fb4d4] mt-2">رسید در انتظار بررسی</p>
        </div>

        <div className="card p-3.5 sm:p-5 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
            <span className="text-xs sm:text-sm font-semibold text-[#c5d2e5]">کل پرداخت‌ها</span>
            <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#3a1f20] text-[#ff7468] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-[#ffffff]">{myPayments.length.toLocaleString("fa-IR")}</div>
          <p className="text-[11px] sm:text-xs text-[#9fb4d4] mt-2">رسید ثبت‌شده</p>
        </div>
      </div>

      <FeeCalendar classes={classes} enrollments={myEnrollments} payments={myPayments} />

      <div className="grid xl:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-bold text-[#ffffff] text-lg">کلاس‌های شما</h2>
            <Link href="/dashboard/classes" className="text-sm font-bold text-[#ff7900] hover:underline">مدیریت کلاس‌ها</Link>
          </div>
          {myEnrollments.length === 0 ? (
            <div className="bg-[#071a36] border border-dashed border-[#1c477d] rounded-2xl p-8 text-center">
              <p className="text-[#c5d2e5] mb-4">هنوز در کلاسی ثبت‌نام نکرده‌اید.</p>
              <Link href="/dashboard/classes" className="btn-primary !py-2.5 !px-5 !text-sm">مشاهده کلاس‌ها</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {myEnrollments.map((en) => {
                const cls = classes.find((c) => c.id === en.classId);
                if (!cls) return null;
                return (
                  <div key={en.id} className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#071a36] border border-[#153c75]">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-2.5 h-10 rounded-full shrink-0" style={{ background: cls.color }} />
                      <div className="min-w-0">
                        <div className="font-bold text-[#ffffff] truncate">{cls.title}</div>
                        <div className="text-xs text-[#9fb4d4] mt-1">{cls.days} | {cls.time}</div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#c5d2e5] bg-[#082d60] px-3 py-1.5 rounded-lg border border-[#1c477d] shrink-0">{cls.coach}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-bold text-[#ffffff] text-lg">آخرین پرداخت‌ها</h2>
            <Link href="/dashboard/payments" className="text-sm font-bold text-[#ff7900] hover:underline">مشاهده همه</Link>
          </div>
          {myPayments.length === 0 ? (
            <div className="bg-[#071a36] border border-dashed border-[#1c477d] rounded-2xl p-8 text-center">
              <p className="text-[#c5d2e5] mb-4">هنوز پرداختی ثبت نکرده‌اید.</p>
              <Link href="/dashboard/payments" className="btn-primary !py-2.5 !px-5 !text-sm">ثبت پرداخت</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {myPayments.slice(0, 4).map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#071a36] border border-[#153c75]">
                  <div className="min-w-0">
                    <div className="font-bold text-[#ffffff] text-sm">{formatToman(p.amount)}</div>
                    <div className="text-xs text-[#9fb4d4] mt-1">{p.month} • {formatDate(p.createdAt)}</div>
                  </div>
                  <span className={`status-badge ${p.status === "approved" ? "status-approved" : p.status === "rejected" ? "status-rejected" : "status-pending"}`}>
                    {p.status === "approved" ? "تایید شده" : p.status === "rejected" ? "رد شده" : "در انتظار بررسی"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </DashboardShell>
  );
}
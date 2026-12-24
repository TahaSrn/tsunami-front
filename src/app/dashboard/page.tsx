"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth, formatToman, formatDate } from "@/lib/auth";
import { DashboardShell } from "@/components/DashboardShell";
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

  const profileFields = [user.name, user.phone, user.birthDate, user.nationalId, user.belt, user.avatar];
  const profileScore = Math.round((profileFields.filter(Boolean).length / profileFields.length) * 100);

  return (
    <DashboardShell title={<span className="inline-flex items-center gap-2.5">سلام {user.name.split(" ")[0]} <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#1a9e8f]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.9 4.8L19 9.7l-4.1 3.4 1.3 5.2L12 15.6 7.8 18.3l1.3-5.2L5 9.7l5.1-1.9L12 3z"/><path d="M5 3v3M3.5 4.5h3M19 17v3M17.5 18.5h3"/></svg></span>} subtitle="خلاصه وضعیت حساب و فعالیت‌های شما را اینجا ببینید.">
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-[#6a7c8d]">تکمیل پروفایل</span>
            <span className="w-10 h-10 rounded-xl bg-[#e6f7f5] text-[#1a9e8f] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>
            </span>
          </div>
          <div className="text-2xl font-extrabold text-[#0c223a]">{profileScore.toLocaleString("fa-IR")}%</div>
          <div className="mt-3 h-2 bg-[#edf1f5] rounded-full overflow-hidden">
            <div className="h-full bg-[#1a9e8f] rounded-full" style={{ width: `${profileScore}%` }} />
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-[#6a7c8d]">کلاس‌های ثبت‌نام‌شده</span>
            <span className="w-10 h-10 rounded-xl bg-[#eef3ff] text-[#4f6fd8] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
            </span>
          </div>
          <div className="text-2xl font-extrabold text-[#0c223a]">{myEnrollments.length.toLocaleString("fa-IR")}</div>
          <p className="text-xs text-[#7a8a99] mt-2">کلاس فعال</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-[#6a7c8d]">پرداخت‌های در انتظار</span>
            <span className="w-10 h-10 rounded-xl bg-[#fff7e6] text-[#d89a1f] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
            </span>
          </div>
          <div className="text-2xl font-extrabold text-[#0c223a]">{pending.toLocaleString("fa-IR")}</div>
          <p className="text-xs text-[#7a8a99] mt-2">رسید در انتظار بررسی</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-[#6a7c8d]">کل پرداخت‌ها</span>
            <span className="w-10 h-10 rounded-xl bg-[#fdecea] text-[#e85d4a] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>
            </span>
          </div>
          <div className="text-2xl font-extrabold text-[#0c223a]">{myPayments.length.toLocaleString("fa-IR")}</div>
          <p className="text-xs text-[#7a8a99] mt-2">رسید ثبت‌شده</p>
        </div>
      </div>

      <div className="grid xl:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-bold text-[#102033] text-lg">کلاس‌های شما</h2>
            <Link href="/dashboard/classes" className="text-sm font-bold text-[#1a9e8f] hover:underline">مدیریت کلاس‌ها</Link>
          </div>
          {myEnrollments.length === 0 ? (
            <div className="bg-[#f8fafb] border border-dashed border-[#d7e2ea] rounded-2xl p-8 text-center">
              <p className="text-[#6a7c8d] mb-4">هنوز در کلاسی ثبت‌نام نکرده‌اید.</p>
              <Link href="/dashboard/classes" className="btn-primary !py-2.5 !px-5 !text-sm">مشاهده کلاس‌ها</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {myEnrollments.map((en) => {
                const cls = classes.find((c) => c.id === en.classId);
                if (!cls) return null;
                return (
                  <div key={en.id} className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#f8fafb] border border-[#edf1f5]">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-2.5 h-10 rounded-full shrink-0" style={{ background: cls.color }} />
                      <div className="min-w-0">
                        <div className="font-bold text-[#102033] truncate">{cls.title}</div>
                        <div className="text-xs text-[#7a8a99] mt-1">{cls.days} | {cls.time}</div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#5a6d7f] bg-white px-3 py-1.5 rounded-lg border border-[#e8edf2] shrink-0">{cls.coach}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-bold text-[#102033] text-lg">آخرین پرداخت‌ها</h2>
            <Link href="/dashboard/payments" className="text-sm font-bold text-[#1a9e8f] hover:underline">مشاهده همه</Link>
          </div>
          {myPayments.length === 0 ? (
            <div className="bg-[#f8fafb] border border-dashed border-[#d7e2ea] rounded-2xl p-8 text-center">
              <p className="text-[#6a7c8d] mb-4">هنوز پرداختی ثبت نکرده‌اید.</p>
              <Link href="/dashboard/payments" className="btn-primary !py-2.5 !px-5 !text-sm">ثبت پرداخت</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {myPayments.slice(0, 4).map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#f8fafb] border border-[#edf1f5]">
                  <div className="min-w-0">
                    <div className="font-bold text-[#102033] text-sm">{formatToman(p.amount)}</div>
                    <div className="text-xs text-[#7a8a99] mt-1">{p.month} • {formatDate(p.createdAt)}</div>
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

      {profileScore < 100 && (
        <div className="mt-6 bg-[#fffaf0] border border-[#f3e2b8] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-[#8a5a00] mb-1">پروفایل شما کامل نیست</h3>
            <p className="text-sm text-[#8a6a2f]">برای تکمیل پرونده باشگاهی و ثبت اطلاعات، پروفایل خود را کامل کنید.</p>
          </div>
          <Link href="/dashboard/profile" className="btn-primary !bg-[#f2a93b] !shadow-none hover:!bg-[#e09a2f] !text-[#3d2a00] shrink-0">تکمیل پروفایل</Link>
        </div>
      )}
    </DashboardShell>
  );
}
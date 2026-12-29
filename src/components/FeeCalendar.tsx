"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatToman } from "@/lib/auth";
import type { Enrollment, Payment } from "@/lib/auth";
import type { ClassItem } from "@/lib/data";
import { PERSIAN_MONTHS, monthKeyLabel, monthName, persianMonthKey, persianTodayLabel } from "@/lib/persian-months";

type MonthStatus = "paid" | "pending" | "unpaid" | "rejected" | "upcoming" | "none";

const STATUS_META: Record<MonthStatus, { label: string; tileLabel: string; text: string; bg: string }> = {
  paid: { label: "پرداخت شده", tileLabel: "پرداخت‌شده", text: "text-[#42d68f]", bg: "bg-[#0f3326]" },
  pending: { label: "در انتظار تایید", tileLabel: "در انتظار", text: "text-[#ffc857]", bg: "bg-[#33290f]" },
  unpaid: { label: "پرداخت نشده", tileLabel: "پرداخت‌نشده", text: "text-[#ff7468]", bg: "bg-[#3a1f20]" },
  rejected: { label: "رد شده", tileLabel: "رد شده", text: "text-[#ff7468]", bg: "bg-[#3a1f20]" },
  upcoming: { label: "موعد نرسیده", tileLabel: "موعد نرسیده", text: "text-[#9fb4d4]", bg: "bg-[#0b3a78]" },
  none: { label: "بدون شهریه", tileLabel: "—", text: "text-[#7c94b8]", bg: "bg-[#0b3a78]" },
};

function StatusIcon({ status }: { status: MonthStatus }) {
  const cls = "w-3.5 h-3.5 shrink-0";
  if (status === "paid") {
    return <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7" /></svg>;
  }
  if (status === "pending") {
    return <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></svg>;
  }
  if (status === "unpaid" || status === "rejected") {
    return <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5V13m0 3.5h.01" /></svg>;
  }
  return <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 12h12" /></svg>;
}

function paymentMonthKey(payment: Payment): number {
  if (typeof payment.monthKey === "number" && payment.monthKey > 0) return payment.monthKey;
  const parts = String(payment.month || "").trim().split(/\s+/);
  const index = PERSIAN_MONTHS.indexOf(parts[0]);
  const year = Number(parts[1]?.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))));
  if (index >= 0 && Number.isFinite(year) && year > 0) return year * 12 + index + 1;
  return persianMonthKey(payment.createdAt);
}

function classMonthStatus(cls: ClassItem, monthKey: number, payments: Payment[], currentKey: number, enrollKey: number): MonthStatus | null {
  if (monthKey < enrollKey) return null;
  const mine = payments.filter((payment) => payment.classId === cls.id && paymentMonthKey(payment) === monthKey);
  if (mine.some((payment) => payment.status === "approved")) return "paid";
  if (mine.some((payment) => payment.status === "pending")) return "pending";
  const rejected = mine.some((payment) => payment.status === "rejected");
  if (cls.feeType === "session") return rejected ? "rejected" : null;
  if (rejected) return "rejected";
  return monthKey > currentKey ? "upcoming" : "unpaid";
}

function aggregateStatus(statuses: MonthStatus[]): MonthStatus {
  if (statuses.length === 0) return "none";
  if (statuses.some((status) => status === "unpaid" || status === "rejected")) return "unpaid";
  if (statuses.some((status) => status === "pending")) return "pending";
  if (statuses.some((status) => status === "upcoming")) return "upcoming";
  return "paid";
}

type FeeCalendarProps = {
  classes: ClassItem[];
  enrollments: Enrollment[];
  payments: Payment[];
};

export function FeeCalendar({ classes, enrollments, payments }: FeeCalendarProps) {
  const [currentKey, setCurrentKey] = useState(0);
  const [selectedKey, setSelectedKey] = useState(0);
  const [today, setToday] = useState("");

  useEffect(() => {
    const key = persianMonthKey();
    setCurrentKey(key);
    setSelectedKey(key);
    setToday(persianTodayLabel());
  }, []);

  if (!currentKey) return null;

  const myEnrollments = enrollments.filter((enrollment) => classes.some((cls) => cls.id === enrollment.classId));
  const enrollKeyOf = (enrollment: Enrollment) => persianMonthKey(enrollment.enrolledAt || enrollment.createdAt || "") || 0;

  const statusForMonth = (monthKey: number) =>
    aggregateStatus(
      myEnrollments
        .map((enrollment) => {
          const cls = classes.find((item) => item.id === enrollment.classId);
          return cls ? classMonthStatus(cls, monthKey, payments, currentKey, enrollKeyOf(enrollment)) : null;
        })
        .filter((status): status is MonthStatus => status !== null)
    );

  const details = myEnrollments.flatMap((enrollment) => {
    const cls = classes.find((item) => item.id === enrollment.classId);
    if (!cls) return [];
    const status = classMonthStatus(cls, selectedKey, payments, currentKey, enrollKeyOf(enrollment));
    if (!status) return [];
    const payment = payments.find(
      (item) => item.classId === cls.id && paymentMonthKey(item) === selectedKey && item.status !== "rejected"
    );
    return [{ cls, status, isSession: cls.feeType === "session", amount: payment?.amount ?? cls.price }];
  });

  const currentYear = Math.floor((currentKey - 1) / 12);
  const rangeStart = currentKey - 5;
  const rangeEnd = currentKey + 6;
  const visibleMonths = Array.from({ length: 12 }, (_, index) => rangeStart + index);
  const selectedAggregate = aggregateStatus(details.map((item) => item.status));
  const emptyText =
    myEnrollments.length === 0
      ? "برای دیدن وضعیت شهریه، ابتدا در یک کلاس ثبت‌نام کنید."
      : selectedKey > currentKey
        ? "هنوز به این ماه نرسیده‌ایم؛ شهریه‌ای برای آن موعد نشده است."
        : "برای این ماه شهریه ماهانه‌ای وجود ندارد.";

  return (
    <div className="card p-5 sm:p-6 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="font-bold text-[#ffffff] text-lg">تقویم شهریه</h2>
          <p className="text-xs text-[#9fb4d4] mt-1">وضعیت پرداخت شهریه از {monthKeyLabel(rangeStart)} تا {monthKeyLabel(rangeEnd)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0e2f66] border border-[#1c477d] text-xs font-bold text-[#7cc0ff]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff7900]" aria-hidden="true" />
            ماه جاری: {monthKeyLabel(currentKey)}
          </span>
          {today && (
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#071a36] border border-[#153c75] text-xs font-bold text-[#c5d2e5]">
              امروز: {today}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
        {visibleMonths.map((key) => {
          const status = statusForMonth(key);
          const meta = STATUS_META[status];
          const isCurrent = key === currentKey;
          const isSelected = key === selectedKey;
          const monthYear = Math.floor((key - 1) / 12);
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedKey(key)}
              aria-pressed={isSelected}
              className={`flex flex-col items-start gap-2 rounded-xl border p-3 text-right transition-all duration-200 ${
                isSelected
                  ? "border-[#36a9ff] bg-[#0e2f66] shadow-[0_0_0_1px_rgba(54,169,255,0.35)]"
                  : isCurrent
                    ? "border-[#ff7900]/60 bg-[#0a244d] hover:border-[#ff9633]"
                    : "border-[#153c75] bg-[#071a36] hover:border-[#2a5fa8] hover:bg-[#0a244d]"
              }`}
            >
              <span className="flex w-full items-center justify-between gap-1">
                <span className={`text-sm font-bold ${isCurrent ? "text-[#ffffff]" : "text-[#dce5f1]"}`}>
                  {monthName(key)}
                  {monthYear !== currentYear && (
                    <span className="ms-1 text-[10px] font-semibold text-[#9fb4d4]">{monthYear.toLocaleString("fa-IR", { useGrouping: false })}</span>
                  )}
                </span>
                {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-[#ff7900] shadow-[0_0_0_3px_rgba(255,121,0,0.2)]" aria-hidden="true" />}
              </span>
              <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${meta.text}`}>
                <StatusIcon status={status} />
                {meta.tileLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-2xl border border-[#153c75] bg-[#071a36] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="text-base font-extrabold text-[#ffffff]">{monthKeyLabel(selectedKey)}</span>
            {selectedKey === currentKey && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#3a2410] text-[#ffb066]">ماه جاری</span>
            )}
          </div>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${STATUS_META[selectedAggregate].bg} ${STATUS_META[selectedAggregate].text}`}>
            <StatusIcon status={selectedAggregate} />
            {STATUS_META[selectedAggregate].label}
          </span>
        </div>

        {details.length === 0 ? (
          <p className="text-sm text-[#9fb4d4]">{emptyText}</p>
        ) : (
          <div className="space-y-2.5">
            {details.map((item) => {
              const meta = STATUS_META[item.status];
              return (
                <div key={item.cls.id} className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#082d60] border border-[#153c75]">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-2 h-9 rounded-full shrink-0" style={{ background: item.cls.color }} />
                    <div className="min-w-0">
                      <div className="font-bold text-[#ffffff] text-sm truncate">{item.cls.title}</div>
                      <div className="text-xs text-[#9fb4d4] mt-0.5">
                        {formatToman(item.amount)}
                        {item.isSession ? " · جلسه‌ای" : ""}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {item.status !== "upcoming" && (
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${meta.bg} ${meta.text}`}>
                        <StatusIcon status={item.status} />
                        {meta.label}
                      </span>
                    )}
                    {(item.status === "unpaid" || item.status === "rejected" || item.status === "upcoming") && (
                      <Link href="/dashboard/payments" className="btn-primary !py-2 !px-3.5 !text-xs !shadow-none">ثبت پرداخت</Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[#9fb4d4]">
        {(["paid", "pending", "unpaid", "upcoming"] as MonthStatus[]).map((status) => (
          <span key={status} className="inline-flex items-center gap-1.5">
            <span className={STATUS_META[status].text}>
              <StatusIcon status={status} />
            </span>
            {STATUS_META[status].label}
          </span>
        ))}
      </div>
    </div>
  );
}

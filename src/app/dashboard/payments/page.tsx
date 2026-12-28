"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useAuth, formatToman, formatDate, resolveMediaUrl } from "@/lib/auth";
import { DashboardShell } from "@/components/DashboardShell";
import { api } from "@/lib/api";
import type { ClassItem } from "@/lib/data";

const MONTHS = [
  "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
  "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند",
];

function persianMonthKey(dateValue?: string) {
  const date = dateValue ? new Date(dateValue) : new Date();
  const current: [number, number] = [date.getMonth() + 1, date.getDate()];
  const starts: [number, number][] = [[3, 21], [4, 21], [5, 22], [6, 22], [7, 23], [8, 23], [9, 23], [10, 23], [11, 22], [12, 22], [1, 21], [2, 20]];
  const order = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];
  const pos = ([month, day]: [number, number]) => order.indexOf(month) * 100 + day;
  const currentPos = pos(current);
  let index = 11;
  for (let i = 0; i < starts.length; i++) {
    if (pos(starts[i]) <= currentPos) index = i;
  }
  const year = date.getFullYear() - (current[0] > 3 || (current[0] === 3 && current[1] >= 21) ? 621 : 622);
  return year * 12 + index + 1;
}

function labelForMonthKey(key: number) {
  const index = (key - 1) % 12;
  const year = Math.floor((key - 1) / 12);
  return `${MONTHS[index]} ${year}`;
}

export default function PaymentsPage() {
  const { user, enrollments, payments, addPayment } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);
  const [classId, setClassId] = useState("");
  const [sessions, setSessions] = useState("1");
  const [month, setMonth] = useState("");
  const [description, setDescription] = useState("");
  const [receiptName, setReceiptName] = useState("");
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [currentKey, setCurrentKey] = useState(0);

  useEffect(() => {
    api<ClassItem[]>("/api/classes").then(setClasses).catch(() => {});
    setCurrentKey(persianMonthKey());
  }, []);

  const myPayments = useMemo(() => payments.filter((p) => p.userId === user?.id), [payments, user]);
  const myEnrollments = useMemo(() => enrollments.filter((e) => e.userId === user?.id), [enrollments, user]);
  const selectedEnrollment = myEnrollments.find((e) => e.classId === classId);
  const selectedClass = classes.find((item) => item.id === classId);
  const isSessionFee = selectedClass?.feeType === "session";
  const sessionsNum = Number(sessions);
  const validSessions = Number.isInteger(sessionsNum) && sessionsNum >= 1 && sessionsNum <= 100;
  const amount = selectedClass
    ? String(isSessionFee ? (validSessions ? selectedClass.price * sessionsNum : 0) : selectedClass.price)
    : "";
  const availableMonths = useMemo(() => {
    if (!selectedEnrollment || !currentKey) return [];
    const enrollKey = persianMonthKey(selectedEnrollment.enrolledAt || selectedEnrollment.createdAt);
    const from = Math.min(enrollKey, currentKey);
    const until = currentKey + 5;
    return Array.from({ length: until - from + 1 }, (_, index) => {
      const key = from + index;
      return { key, label: labelForMonthKey(key) };
    });
  }, [selectedEnrollment, currentKey]);
  const monthlyTotal = useMemo(() => {
    return myEnrollments.reduce((sum, e) => {
      const cls = classes.find((c) => c.id === e.classId);
      return sum + (cls?.price || 0);
    }, 0);
  }, [myEnrollments, classes]);

  if (!user) return <DashboardShell title="پرداخت و شهریه"><div /></DashboardShell>;

  const onPickReceipt = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const okType = file.type.startsWith("image/") || file.type === "application/pdf";
    if (!okType) {
      toast.error("فرمت فایل مجاز نیست. تصویر یا PDF ارسال کنید.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("حجم فایل نباید بیشتر از ۵ مگابایت باشد.");
      return;
    }
    setReceiptFile(file);
    setReceiptName(file.name);
  };

  const clearReceipt = () => {
    setReceiptFile(null);
    setReceiptName("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClass) {
      toast.error("کلاس مربوط به این شهریه را انتخاب کنید.");
      return;
    }
    let amountNum = selectedClass.price;
    let sessionsParam: number | undefined;
    if (isSessionFee) {
      if (!validSessions) {
        toast.error("تعداد جلسات را بین ۱ تا ۱۰۰ وارد کنید.");
        return;
      }
      amountNum = selectedClass.price * sessionsNum;
      sessionsParam = sessionsNum;
    }
    if (!month) {
      toast.error("ماه یا دوره پرداخت را مشخص کنید.");
      return;
    }
    if (!receiptFile) {
      toast.error("لطفاً تصویر یا فایل رسید واریزی را انتخاب کنید.");
      return;
    }
    setSaving(true);
    const res = await addPayment({
      amount: amountNum,
      month,
      classId,
      sessions: sessionsParam,
      description: description.trim(),
      receiptFile,
    });
    setSaving(false);
    if (!res.ok) {
      toast.error(res.error || "خطا در ثبت پرداخت.");
      return;
    }
    setClassId("");
    setMonth("");
    setSessions("1");
    setDescription("");
    clearReceipt();
    toast.success("رسید پرداخت با موفقیت ثبت شد و در انتظار بررسی قرار گرفت.");
  };

  const statusLabel = (s: string) => (s === "approved" ? "تایید شده" : s === "rejected" ? "رد شده" : "در انتظار بررسی");
  const statusClass = (s: string) => (s === "approved" ? "status-approved" : s === "rejected" ? "status-rejected" : "status-pending");

  return (
    <DashboardShell title="پرداخت و شهریه" subtitle="رسید پرداخت خود را ثبت کنید تا بعد از بررسی وضعیت آن مشخص شود.">
      <div className="grid lg:grid-cols-[1fr_340px] gap-6 mb-6 items-start">
        <div className="card p-6 md:p-7">
          <h2 className="font-bold text-[#ffffff] text-lg mb-1">ثبت پرداخت جدید</h2>
          <p className="text-sm text-[#9fb4d4] mb-6">پس از واریز شهریه، اطلاعات و عکس آن را در این فرم ثبت کنید.</p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="input-label" htmlFor="classId">کلاس *</label>
                <select id="classId" className="input-field" value={classId} onChange={(e) => { setClassId(e.target.value); setMonth(""); setSessions("1"); }} required>
                  <option value="">انتخاب کلاس</option>
                  {myEnrollments.map((enrollment) => {
                    const classItem = classes.find((item) => item.id === enrollment.classId);
                    return <option key={enrollment.id} value={enrollment.classId}>{classItem?.title || "کلاس"}</option>;
                  })}
                </select>
                {myEnrollments.length === 0 && <p className="text-xs text-[#ff7468] mt-2">برای ثبت شهریه ابتدا در یک کلاس ثبت‌نام کنید.</p>}
              </div>
              {isSessionFee && selectedClass && (
                <div>
                  <label className="input-label" htmlFor="sessions">تعداد جلسات *</label>
                  <input
                    id="sessions"
                    className="input-field"
                    type="number"
                    min={1}
                    max={100}
                    required
                    dir="ltr"
                    value={sessions}
                    onChange={(e) => setSessions(e.target.value)}
                  />
                  <p className="text-xs text-[#9fb4d4] mt-2">{formatToman(selectedClass.price)} برای هر جلسه</p>
                </div>
              )}
              <div>
                <label className="input-label" htmlFor="amount">{isSessionFee ? "مبلغ کل (تومان) *" : "مبلغ شهریه (تومان) *"}</label>
                <input
                  id="amount"
                  className="input-field bg-[#0b3268] font-bold text-[#ffffff] cursor-not-allowed"
                  value={amount}
                  readOnly
                  dir="ltr"
                  required
                />
                {amount && Number(amount) > 0 && selectedClass && (
                  <p className="text-xs text-[#9fb4d4] mt-2">
                    {isSessionFee
                      ? `${formatToman(selectedClass.price)} × ${sessionsNum.toLocaleString("fa-IR")} جلسه · مبلغ قابل تغییر نیست`
                      : `${formatToman(Number(amount))} · مبلغ شهریه این کلاس است و قابل تغییر نیست`}
                  </p>
                )}
              </div>
              <div>
                <label className="input-label" htmlFor="month">دوره / ماه پرداخت *</label>
                <select id="month" className="input-field" value={month} onChange={(e) => setMonth(e.target.value)} required>
                  <option value="">انتخاب کنید</option>
                  {availableMonths.map(({ key, label }) => (
                    <option key={key} value={label}>
                      {label}{key === currentKey ? " (ماه جاری)" : key > currentKey ? " (پیش‌پرداخت)" : ""}
                    </option>
                  ))}
                </select>
                {classId && availableMonths.length === 0 && <p className="text-xs text-[#ff7468] mt-2">هنوز ماه قابل پرداختی برای این ثبت‌نام وجود ندارد.</p>}
              </div>
            </div>

            <div>
              <label className="input-label" htmlFor="desc">توضیحات (اختیاری)</label>
              <input id="desc" className="input-field" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <div>
              <label className="input-label">فایل رسید پرداخت *</label>
              <div className="border-2 border-dashed border-[#1c477d] rounded-2xl p-5 bg-[#071a36]">
                <input ref={fileRef} type="file" accept="image/*,application/pdf" className="hidden" onChange={onPickReceipt} />
                {!receiptFile ? (
                  <div className="text-center py-3">
                    <div className="w-12 h-12 mx-auto rounded-xl bg-[#071a36] text-[#8ea6c8] flex items-center justify-center mb-3">
                      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 16V4m0 0 4 4m-4-4-4 4"/><path d="M4 20h16"/></svg>
                    </div>
                    <p className="text-sm text-[#c5d2e5] mb-3">فایل رسید را انتخاب کنید (عکس یا PDF، حداکثر ۵ مگابایت)</p>
                    <button type="button" onClick={() => fileRef.current?.click()} className="btn-secondary !py-2.5 !px-5 !text-sm">
                      انتخاب فایل رسید
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/></svg>
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-[#ffffff] text-sm truncate">{receiptName}</div>
                        <div className="text-xs text-[#42d68f] mt-1">فایل آماده ارسال است</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => fileRef.current?.click()} className="btn-ghost !text-sm">تغییر فایل</button>
                      <button type="button" onClick={clearReceipt} className="btn-ghost !text-sm !text-[#ff7468] hover:!bg-[#3a1f20]">حذف</button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={saving || myEnrollments.length === 0}>{saving ? "در حال ثبت..." : "ثبت و ارسال رسید"}</button>
          </form>
        </div>

        <div className="space-y-5">
          <div className="card p-6">
            <h3 className="font-bold text-[#ffffff] mb-4">خلاصه وضعیت</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-[#153c75]">
                <span className="text-[#c5d2e5]">تعداد کلاس‌های شما</span>
                <span className="font-bold text-[#ffffff]">{myEnrollments.length.toLocaleString("fa-IR")} کلاس</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-[#153c75]">
                <span className="text-[#c5d2e5]">جمع شهریه ماهانه</span>
                <span className="font-extrabold text-[#ffffff]">{formatToman(monthlyTotal)}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[#c5d2e5]">آخرین پرداخت شما</span>
                {myPayments[0] ? (
                  <span className={`status-badge ${statusClass(myPayments[0].status)}`}>{statusLabel(myPayments[0].status)}</span>
                ) : (
                  <span className="text-[#7c94b8]">-</span>
                )}
              </div>
            </div>
            <p className="text-xs text-[#9fb4d4] mt-4 leading-6">
              با انتخاب کلاس، مبلغ به‌صورت خودکار محاسبه می‌شود و امکان تغییر آن وجود ندارد. در کلاس‌های جلسه‌ای تعداد جلسات را وارد کنید تا مبلغ برابر با شهریه هر جلسه ضرب در تعداد جلسات شود. می‌توانید شهریه ماه جاری تا ۵ ماه آینده را ثبت کنید.
            </p>
          </div>

          <div className="bg-[#0b3268] border border-[#123a78] rounded-2xl p-5">
            <h3 className="font-bold text-[#bfe0ff] mb-2 flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
              روند بررسی پرداخت
            </h3>
            <ul className="text-sm text-[#9fb4d4] space-y-2 leading-7">
              <li>۱. رسید پرداخت را ارسال و ثبت می‌کنید.</li>
              <li>۲. پرداخت با وضعیت «در انتظار بررسی» ذخیره می‌شود.</li>
              <li>۳. مدیر بعداً آن را بررسی و تایید یا رد می‌کند.</li>
              <li>۴. وضعیت در همین صفحه برای شما قابل مشاهده خواهد بود.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card p-6 md:p-7">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="font-bold text-[#ffffff] text-lg">تاریخچه پرداخت‌ها</h2>
          <span className="text-sm text-[#9fb4d4]">{myPayments.length.toLocaleString("fa-IR")} مورد</span>
        </div>

        {myPayments.length === 0 ? (
          <div className="bg-[#071a36] border border-dashed border-[#1c477d] rounded-2xl p-10 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0b3a78] text-[#8ea6c8] flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>
            </div>
            <p className="text-[#c5d2e5] font-medium mb-1">هنوز پرداختی ثبت نشده است</p>
            <p className="text-sm text-[#8ea6c8]">پس از ارسال شهریه، رسید خود را در این قسمت ثبت کنید.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>دوره</th>
                  <th>مبلغ</th>
                  <th>تاریخ ثبت</th>
                  <th>رسید</th>
                  <th>وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {myPayments.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="font-semibold text-[#ffffff]">{p.month}</div>
                      {p.sessions ? <div className="text-xs text-[#9fb4d4] mt-1">{p.sessions.toLocaleString("fa-IR")} جلسه</div> : null}
                      {p.description && <div className="text-xs text-[#9fb4d4] mt-1 max-w-[240px] truncate">{p.description}</div>}
                    </td>
                    <td className="font-semibold whitespace-nowrap">{formatToman(p.amount)}</td>
                    <td className="text-[#c5d2e5] whitespace-nowrap">{formatDate(p.createdAt)}</td>
                    <td>
                      {(p.receiptUrl || p.receiptData) ? (
                        <a
                          href={resolveMediaUrl(p.receiptUrl || p.receiptData)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#ff7900] font-semibold text-sm hover:underline"
                        >
                          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2h16v-2"/></svg>
                          مشاهده
                        </a>
                      ) : (
                        <span className="text-[#7c94b8]">-</span>
                      )}
                    </td>
                    <td>
                      <span className={`status-badge ${statusClass(p.status)}`}>{statusLabel(p.status)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { api, downloadAuthFile } from "@/lib/api";
import { buildAgreementHtml } from "@/lib/agreement";
import { formatDate, formatToman, resolveMediaUrl, useAuth } from "@/lib/auth";
import type { ClassItem } from "@/lib/data";

type Summary = { athletes: number; classes: number; activeEnrollments: number; pendingPayments: number; approvedRevenue: number; newMessages: number; pendingRegistrations: number };
type Payment = { id: string; userId: string; athleteName: string; athletePhone: string; classTitle: string; amount: number; sessions?: number; month: string; status: "pending" | "approved" | "rejected"; createdAt: string; receiptUrl?: string };
type RegStatus = "incomplete" | "pending" | "approved" | "rejected";
type Athlete = {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  role?: string;
  belt?: string;
  nationalId?: string;
  birthDate?: string;
  gender?: string;
  emergencyContact?: string;
  address?: string;
  insurancePhoto?: string;
  medicalLetterPhoto?: string;
  agreementAccepted?: boolean;
  registrationStatus?: RegStatus;
  rejectionReason?: string;
  submittedAt?: string;
  enrollments: { id: string; classId: string; classTitle: string }[];
  approvedMonths: { classTitle: string; month: string }[];
};
type Message = { id: string; name: string; phone: string; message: string; status: "new" | "read" | "archived" };
type Settings = { clubName: string; coachName: string; mobile: string; address: string };
type AdminUser = { id: string; name: string; phone: string; avatar?: string; createdAt?: string };

const blankClass = { title: "", level: "مبتدی", coach: "", days: "", time: "", capacity: 15, feeType: "monthly" as "monthly" | "session", price: 0, ageRange: "", description: "", color: "#ff7900" };
const classFormKeys = Object.keys(blankClass) as (keyof typeof blankClass)[];
const fields: Record<string, string> = { title: "عنوان", level: "سطح", coach: "مربی", days: "روزها", time: "ساعت", capacity: "ظرفیت", feeType: "نوع شهریه", price: "مبلغ شهریه (تومان)", ageRange: "رده سنی", description: "توضیحات", color: "رنگ" };
const toEditableClass = (item: ClassItem & { id?: string }) => ({
  id: item.id,
  title: item.title,
  level: item.level,
  coach: item.coach,
  days: item.days,
  time: item.time,
  capacity: item.capacity,
  feeType: item.feeType || "monthly",
  price: item.price,
  ageRange: item.ageRange,
  description: item.description,
  color: item.color,
});

export default function AdminPage() {
  const { user, ready } = useAuth();
  const [tab, setTab] = useState("overview");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [editing, setEditing] = useState<(typeof blankClass & { id?: string }) | null>(null);
  const [saving, setSaving] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null);
  const [selectedAthleteClasses, setSelectedAthleteClasses] = useState<Athlete | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [adminModal, setAdminModal] = useState(false);
  const [adminsModal, setAdminsModal] = useState(false);
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [adminsLoading, setAdminsLoading] = useState(false);
  const [deletingAdminId, setDeletingAdminId] = useState<string | null>(null);
  const [newAdmin, setNewAdmin] = useState({ name: "", phone: "", password: "", confirm: "" });
  const [creatingAdmin, setCreatingAdmin] = useState(false);
  const [rejectReasons, setRejectReasons] = useState<Record<string, string>>({});
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const actionLockRef = useRef(false);
  const downloadLockRef = useRef(false);

  const beginAction = () => {
    if (actionLockRef.current) return false;
    actionLockRef.current = true;
    return true;
  };

  const load = async () => {
    try {
      const results = await Promise.all([
        api<Summary>("/api/admin/summary", { auth: true }), api<Payment[]>("/api/admin/payments", { auth: true }),
        api<Athlete[]>("/api/admin/users", { auth: true }), api<ClassItem[]>("/api/admin/classes", { auth: true }),
        api<Message[]>("/api/admin/messages", { auth: true }), api<Settings>("/api/settings"),
      ]);
      setSummary(results[0]); setPayments(results[1]); setAthletes(results[2]); setClasses(results[3]); setMessages(results[4]); setSettings(results[5]);
      return results;
    } catch (error: unknown) { toast.error(error instanceof Error ? error.message : "امکان بارگذاری پنل نیست."); }
  };
  useEffect(() => {
    if (!ready || user?.role !== "admin") return;
    const timer = window.setTimeout(() => { void load(); }, 0);
    return () => window.clearTimeout(timer);
  }, [ready, user?.role]);
  useEffect(() => {
    if (!openMenuId) return;
    const close = () => setOpenMenuId(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [openMenuId]);

  const review = async (id: string, status: "approved" | "rejected") => {
    if (!beginAction()) return;
    setSaving(true);
    try { await api("/api/admin/payments/" + id, { method: "PATCH", auth: true, json: { status } }); toast.success(status === "approved" ? "رسید تایید شد و شهریه ورزشکار ثبت گردید." : "رسید رد شد."); await load(); }
    catch (error: unknown) { toast.error(error instanceof Error ? error.message : "خطا در بررسی رسید."); }
    finally { setSaving(false); actionLockRef.current = false; }
  };
  const reviewRegistration = async (id: string, status: "approved" | "rejected", reason = "") => {
    if (status === "rejected" && !reason.trim()) {
      toast.error("لطفاً دلیل رد درخواست را بنویسید تا برای ورزشکار نمایش داده شود.");
      return;
    }
    if (!beginAction()) return;
    setSaving(true);
    try {
      await api(`/api/admin/users/${id}/registration`, { method: "PATCH", auth: true, json: { status, reason } });
      toast.success(status === "approved" ? "ثبت‌نام ورزشکار تأیید شد و اکنون می‌تواند در کلاس ثبت‌نام کند." : "دلیل رد درخواست برای ورزشکار ارسال شد.");
      setRejectingId(null);
      setRejectReasons((prev) => ({ ...prev, [id]: "" }));
      await load();
    } catch (error: unknown) { toast.error(error instanceof Error ? error.message : "خطا در بررسی ثبت‌نام."); }
    finally { setSaving(false); actionLockRef.current = false; }
  };
  const removeAthleteFromClass = async (athlete: Athlete, enrollment: Athlete["enrollments"][number]) => {
    if (!beginAction()) return;
    if (!window.confirm(`ورزشکار «${athlete.name}» فقط از کلاس «${enrollment.classTitle}» حذف شود؟`)) {
      actionLockRef.current = false;
      return;
    }
    setSaving(true);
    try {
      await api(`/api/admin/users/${athlete.id}/enrollments/${enrollment.classId}`, { method: "DELETE", auth: true });
      toast.success("ورزشکار از این کلاس حذف شد.");
      const results = await load();
      if (results) setSelectedAthleteClasses(results[2].find((item) => item.id === athlete.id) || null);
    } catch (error: unknown) { toast.error(error instanceof Error ? error.message : "خطا در حذف ورزشکار از کلاس."); }
    finally { setSaving(false); actionLockRef.current = false; }
  };
  const deleteAthlete = async (athlete: Athlete) => {
    if (!beginAction()) return;
    if (!window.confirm(`ورزشکار «${athlete.name}» به‌طور کامل از باشگاه، همه کلاس‌ها و سوابق پرداخت حذف شود؟ این عمل قابل بازگشت نیست.`)) {
      actionLockRef.current = false;
      return;
    }
    setSaving(true);
    try {
      await api(`/api/admin/users/${athlete.id}`, { method: "DELETE", auth: true });
      toast.success("ورزشکار از باشگاه و همه کلاس‌ها حذف شد.");
      setSelectedAthleteClasses(null);
      setSelectedAthlete(null);
      await load();
    } catch (error: unknown) { toast.error(error instanceof Error ? error.message : "خطا در حذف ورزشکار."); }
    finally { setSaving(false); actionLockRef.current = false; }
  };
  const viewAthleteDocument = (url: string | undefined, label: string) => {
    if (!url) { toast.error(`${label} برای این ورزشکار بارگذاری نشده است.`); return; }
    window.open(resolveMediaUrl(url), "_blank", "noopener,noreferrer");
  };
  const downloadAthleteAgreement = async (athlete: Athlete) => {
    if (downloadLockRef.current) return;
    downloadLockRef.current = true;
    setDownloadingId(athlete.id);
    const filename = `تعهدنامه-${athlete.name.replace(/[^\w\u0600-\u06FF\s-]/g, "")}.html`;
    try {
      try {
        await downloadAuthFile(`/api/admin/users/${athlete.id}/agreement`, filename);
        toast.success("تعهدنامه ورزشکار دانلود شد.");
      } catch {
        try {
          const html = buildAgreementHtml({ ...athlete, signed: Boolean(athlete.agreementAccepted), submittedAt: athlete.submittedAt });
          const blob = new Blob([html], { type: "text/html;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          link.remove();
          URL.revokeObjectURL(url);
          toast.success("تعهدنامه ورزشکار دانلود شد.");
        } catch {
          toast.error("خطا در دانلود تعهدنامه.");
        }
      }
    } finally {
      downloadLockRef.current = false;
      setDownloadingId(null);
    }
  };
  const saveClass = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing) return;
    if (!beginAction()) return;
    setSaving(true);
    try { const { id, ...payload } = editing; await api(id ? "/api/admin/classes/" + id : "/api/admin/classes", { method: id ? "PUT" : "POST", auth: true, json: payload }); toast.success("کلاس ذخیره شد."); setEditing(null); await load(); }
    catch (error: unknown) { toast.error(error instanceof Error ? error.message : "ذخیره کلاس ناموفق بود."); }
    finally { setSaving(false); actionLockRef.current = false; }
  };
  const removeClass = async (item: ClassItem) => {
    if (!beginAction()) return;
    if (!window.confirm(`کلاس «${item.title}» و ثبت‌نام همه ورزشکاران در آن حذف شود؟`)) {
      actionLockRef.current = false;
      return;
    }
    setSaving(true);
    try {
      await api("/api/admin/classes/" + item.id, { method: "DELETE", auth: true });
      toast.success("کلاس حذف شد و از پروفایل همه ورزشکاران برداشته شد.");
      const results = await load();
      if (results && selectedAthleteClasses) setSelectedAthleteClasses(results[2].find((a) => a.id === selectedAthleteClasses.id) || null);
    } catch (error: unknown) { toast.error(error instanceof Error ? error.message : "حذف کلاس ناموفق بود."); }
    finally { setSaving(false); actionLockRef.current = false; }
  };
  const changeMessage = async (id: string, status: Message["status"]) => {
    if (!beginAction()) return;
    setSaving(true);
    try { await api("/api/admin/messages/" + id, { method: "PATCH", auth: true, json: { status } }); await load(); }
    catch (error: unknown) { toast.error(error instanceof Error ? error.message : "خطا در تغییر پیام."); }
    finally { setSaving(false); actionLockRef.current = false; }
  };
  const openMessage = (message: Message) => {
    setSelectedMessage(message);
    if (message.status === "new") void changeMessage(message.id, "read");
  };
  const saveSettings = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!settings) return;
    if (!beginAction()) return;
    setSaving(true);
    try { await api("/api/admin/settings", { method: "PUT", auth: true, json: settings }); window.dispatchEvent(new Event("club-settings-changed")); toast.success("تنظیمات ذخیره شد."); }
    catch (error: unknown) { toast.error(error instanceof Error ? error.message : "ذخیره تنظیمات ناموفق بود."); }
    finally { setSaving(false); actionLockRef.current = false; }
  };
  const createAdmin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!newAdmin.name.trim()) { toast.error("نام و نام خانوادگی الزامی است."); return; }
    if (!/^09\d{9}$/.test(newAdmin.phone.trim())) { toast.error("شماره موبایل معتبر نیست. مثال: 09123456789"); return; }
    if (newAdmin.password.length < 8) { toast.error("رمز عبور باید حداقل ۸ کاراکتر باشد."); return; }
    if (newAdmin.password !== newAdmin.confirm) { toast.error("رمز عبور و تکرار آن یکسان نیستند."); return; }
    if (!beginAction()) return;
    setCreatingAdmin(true);
    try {
      await api("/api/admin/admins", { method: "POST", auth: true, json: { name: newAdmin.name.trim(), phone: newAdmin.phone.trim(), password: newAdmin.password } });
      toast.success("ادمین جدید با موفقیت اضافه شد.");
      setNewAdmin({ name: "", phone: "", password: "", confirm: "" });
      setAdminModal(false);
      await load();
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "خطا در اضافه کردن ادمین.");
    } finally { setCreatingAdmin(false); actionLockRef.current = false; }
  };
  const isMainAdmin = user?.phone === "09304130229";
  const openAdminsModal = async () => {
    setAdminsModal(true);
    setAdminsLoading(true);
    try {
      const data = await api<AdminUser[]>("/api/admin/admins", { auth: true });
      setAdmins(Array.isArray(data) ? data : []);
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "خطا در دریافت لیست ادمین‌ها.");
    } finally { setAdminsLoading(false); }
  };
  const deleteAdmin = async (id: string) => {
    if (!isMainAdmin) { toast.error("شما این دسترسی را ندارید"); return; }
    if (!window.confirm("آیا مطمئن هستید که می‌خواهید این ادمین را حذف کنید؟")) return;
    setDeletingAdminId(id);
    try {
      await api(`/api/admin/admins/${id}`, { method: "DELETE", auth: true });
      toast.success("ادمین حذف شد.");
      setAdmins((prev) => prev.filter((item) => item.id !== id));
      await load();
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "خطا در حذف ادمین.");
    } finally { setDeletingAdminId(null); }
  };
  const pending = useMemo(() => payments.filter((item) => item.status === "pending"), [payments]);

  if (!ready) return <main className="container-page py-12">در حال بارگذاری...</main>;
  if (!user || user.role !== "admin") return <main className="container-page py-12 text-center"><div className="card p-10"><h1 className="font-bold text-xl mb-3">دسترسی مدیر لازم است</h1><Link className="btn-primary" href="/login">ورود به حساب</Link></div></main>;
  const pendingRegs = athletes.filter((item) => item.role !== "admin" && item.registrationStatus === "pending");
  const regBadge = (status?: RegStatus) => {
    const map: Record<string, { label: string; cls: string }> = {
      approved: { label: "تأیید شده", cls: "bg-[#0f3326] text-[#42d68f]" },
      pending: { label: "در انتظار تأیید", cls: "bg-[#33290f] text-[#ffc857]" },
      rejected: { label: "رد شده", cls: "bg-[#3a1f20] text-[#ff7468]" },
      incomplete: { label: "پروفایل ناقص", cls: "bg-[#0e2f66] text-[#1685e8]" },
    };
    const item = map[status || "incomplete"];
    return <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${item.cls}`}>{item.label}</span>;
  };
  const nav = [["overview", "نمای کلی"], ["registrations", "تایید ثبت‌نام‌ها"], ["payments", "رسیدها"], ["athletes", "ورزشکاران"], ["classes", "کلاس‌ها"], ["messages", "پیام‌ها"], ["settings", "تنظیمات"]];

  return <main className="flex-1 bg-[#06152f] py-7 md:py-10"><div className="container-page">
    <header className="relative overflow-hidden rounded-[24px] bg-gradient-to-l from-[#06152f] via-[#08244f] to-[#082044] text-white p-6 md:p-8 mb-6 shadow-[0_18px_45px_rgba(0,8,18,0.45)]">
      <div className="absolute -top-16 -right-12 w-56 h-56 rounded-full bg-[#1685e8]/25 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full bg-[#ff7900]/15 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex items-center gap-4 md:gap-5">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/10 ring-1 ring-white/20 flex items-center justify-center text-xl md:text-2xl font-extrabold overflow-hidden shrink-0">
            {user.avatar ? <Image src={resolveMediaUrl(user.avatar)} alt={user.name} width={64} height={64} sizes="64px" className="w-full h-full object-cover" /> : user.name.slice(0, 1)}
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1685e8]/20 border border-[#36a9ff]/35 text-[#bfe0ff] text-xs font-bold mb-2.5">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              مدیریت باشگاه سونامی
            </div>
            <h1 className="text-2xl md:text-[1.75rem] font-extrabold leading-tight">سلام {user.name}</h1>
            <p className="text-sm text-[#c5d2e5] mt-1.5">به پنل مدیریت تکواندو سونامی خوش آمدید؛ وضعیت باشگاه را از اینجا کنترل کنید.</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button type="button" onClick={openAdminsModal} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            مشاهده ادمین‌ها
          </button>
          <Link href="/admin/profile" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>
            ویرایش پروفایل
          </Link>
          <button type="button" onClick={() => setAdminModal(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-[#1255b5] text-white hover:bg-[#0e4a9e] transition-colors shadow-lg shadow-[#ff7900]/25">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>
            اضافه کردن ادمین جدید
          </button>
        </div>
      </div>
    </header>
    <nav className="flex overflow-x-auto gap-2 pb-2 mb-6">{nav.map(([key, label]) => <button key={key} onClick={() => setTab(key)} className={"whitespace-nowrap px-4 py-2.5 rounded-xl font-bold text-sm " + (tab === key ? "bg-[#1255b5] text-white" : "bg-[#082d60] border border-[#1c477d] text-[#c5d2e5]")}>{label}{key === "payments" && pending.length > 0 ? <span className="mr-2 bg-[#ff7900] text-white rounded-full px-1.5">{pending.length.toLocaleString("fa-IR")}</span> : null}{key === "registrations" && pendingRegs.length > 0 ? <span className="mr-2 bg-[#ff7900] text-white rounded-full px-1.5">{pendingRegs.length.toLocaleString("fa-IR")}</span> : null}</button>)}</nav>
    {tab === "overview" && <section><div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">{[["ورزشکاران", summary?.athletes], ["در انتظار تأیید ثبت‌نام", summary?.pendingRegistrations], ["ثبت‌نام فعال", summary?.activeEnrollments], ["رسید در انتظار", summary?.pendingPayments], ["درآمد تاییدشده", summary ? formatToman(summary.approvedRevenue) : "-"], ["کلاس‌ها", summary?.classes], ["پیام‌های جدید", summary?.newMessages]].map(([label, value]) => <div key={String(label)} className="card p-3.5 sm:p-5 min-w-0"><p className="text-xs sm:text-sm text-[#c5d2e5]">{label}</p><p className="text-xl sm:text-2xl font-extrabold text-[#ffffff] mt-1.5 sm:mt-2 break-words">{typeof value === "number" ? value.toLocaleString("fa-IR") : value}</p></div>)}</div><div className="card p-6 mt-6"><h2 className="font-bold text-lg mb-4">رسیدهای نیازمند بررسی</h2>{pending.length ? pending.slice(0, 5).map((item) => <div className="border rounded-xl p-3 mb-2 flex justify-between" key={item.id}><span>{item.athleteName} · {item.classTitle} · {item.month}</span><b>{formatToman(item.amount)}</b></div>) : <p className="text-[#9fb4d4]">رسید بررسی‌نشده‌ای وجود ندارد.</p>}</div></section>}
    {tab === "registrations" && <section className="space-y-6">
      <div className="card p-5 md:p-7">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="font-bold text-lg">درخواست‌های تأیید ثبت‌نام</h2>
          <span className="bg-[#33290f] text-[#ffc857] text-xs font-bold px-3 py-1.5 rounded-full">{pendingRegs.length.toLocaleString("fa-IR")} در انتظار</span>
        </div>
        {pendingRegs.length === 0 ? (
          <p className="text-[#9fb4d4] bg-[#071a36] rounded-xl p-6 text-center">درخواست در انتظار تأییدی وجود ندارد.</p>
        ) : (
          <div className="space-y-4">
            {pendingRegs.map((item) => (
              <article key={item.id} className="rounded-2xl border border-[#1c477d] bg-[#071a36] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#0e2f66] text-[#36a9ff] overflow-hidden flex items-center justify-center font-bold">
                      {item.avatar ? <Image src={resolveMediaUrl(item.avatar)} alt={item.name} width={48} height={48} sizes="48px" className="w-full h-full object-cover" /> : item.name.slice(0, 1)}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-[#ffffff]">{item.name}</h3>
                      <p className="text-xs text-[#9fb4d4]" dir="ltr">{item.phone}</p>
                    </div>
                    {regBadge(item.registrationStatus)}
                  </div>
                  {item.submittedAt && <span className="text-xs text-[#8ea6c8]">ارسال: {formatDate(item.submittedAt)}</span>}
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm mb-4">
                  {[["کد ملی", item.nationalId], ["تاریخ تولد", item.birthDate], ["جنسیت", item.gender === "male" ? "آقا" : item.gender === "female" ? "خانم" : "-"], ["کمربند", item.belt], ["تماس اضطراری", item.emergencyContact], ["آدرس", item.address]].map(([label, value]) => (
                    <div key={String(label)} className="bg-[#082d60] rounded-xl border border-[#153c75] px-3.5 py-2.5">
                      <div className="text-[11px] text-[#8ea6c8]">{label}</div>
                      <div className="font-bold text-[#ffffff] mt-1 break-words" dir={label === "کد ملی" || label === "تماس اضطراری" ? "ltr" : undefined}>{value || "-"}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
                  {item.insurancePhoto ? <a href={resolveMediaUrl(item.insurancePhoto)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-[#0e2f66] text-[#7cc0ff] font-bold px-3 py-2 rounded-xl hover:bg-[#16457f]">عکس بیمه ورزشی <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4h6v6M20 4 10 14"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg></a> : <span className="text-xs text-[#ff7468] font-bold">بیمه ورزشی بارگذاری نشده</span>}
                  {item.medicalLetterPhoto ? <a href={resolveMediaUrl(item.medicalLetterPhoto)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-[#0e2f66] text-[#36a9ff] font-bold px-3 py-2 rounded-xl hover:bg-[#0e3568]">عکس نامه پزشکی <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4h6v6M20 4 10 14"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg></a> : <span className="text-xs text-[#ff7468] font-bold">نامه پزشکی بارگذاری نشده</span>}
                  <span className={`text-xs font-bold px-3 py-2 rounded-xl ${item.agreementAccepted ? "bg-[#0f3326] text-[#42d68f]" : "bg-[#3a1f20] text-[#ff7468]"}`}>
                    {item.agreementAccepted ? "تعهدنامه پذیرفته شده" : "تعهدنامه تأیید نشده"}
                  </span>
                  <button type="button" onClick={() => downloadAthleteAgreement(item)} disabled={downloadingId !== null} className="inline-flex items-center gap-1.5 bg-[#0b356f] text-white font-bold px-3 py-2 rounded-xl hover:bg-[#123a78] text-xs disabled:opacity-60">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2h16v-2"/></svg>
                    دانلود تعهدنامه
                  </button>
                </div>
                <div className="pt-3 border-t border-[#1c477d]">
                  <div className="flex flex-wrap gap-2">
                    <button disabled={saving} onClick={() => reviewRegistration(item.id, "approved")} className="bg-[#1255b5] text-white font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-[#0e4a9e] disabled:opacity-60">تأیید ثبت‌نام</button>
                    <button disabled={saving} onClick={() => setRejectingId(rejectingId === item.id ? null : item.id)} className="bg-[#3a1f20] text-[#ff7468] font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-[#4a2626] disabled:opacity-60">رد درخواست</button>
                  </div>
                  {rejectingId === item.id && (
                    <div className="mt-4 rounded-xl bg-[#2e1a1c] border border-[#5a2c2b] p-4">
                      <label className="input-label !text-[#ff9a91]" htmlFor={`reason-${item.id}`}>دلیل رد درخواست (برای ورزشکار نمایش داده می‌شود) *</label>
                      <textarea
                        id={`reason-${item.id}`}
                        className="input-field min-h-[90px] resize-y bg-[#082d60]"
                        value={rejectReasons[item.id] || ""}
                        onChange={(e) => setRejectReasons((prev) => ({ ...prev, [item.id]: e.target.value }))}
                        placeholder=""
                      />
                      <div className="flex flex-wrap gap-2 mt-3">
                        <button disabled={saving} onClick={() => reviewRegistration(item.id, "rejected", rejectReasons[item.id] || "")} className="bg-[#d8423a] text-white font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-[#c23b32] disabled:opacity-60">ارسال توضیح و رد درخواست</button>
                        <button type="button" onClick={() => setRejectingId(null)} className="btn-secondary !py-2.5 !px-5 !text-sm">انصراف</button>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      <div className="card p-5 md:p-7">
        <h2 className="font-bold text-lg mb-4">وضعیت سایر ورزشکاران</h2>
        <div className="table-wrap"><table className="table"><thead><tr><th>ورزشکار</th><th className="text-center">شماره تماس</th><th>وضعیت</th><th>توضیح</th></tr></thead><tbody>
          {athletes.filter((item) => item.role !== "admin" && item.registrationStatus !== "pending").map((item) => (
            <tr key={item.id}><td className="font-bold">{item.name}</td><td dir="ltr" className="text-center">{item.phone}</td><td>{regBadge(item.registrationStatus)}</td><td className="text-xs text-[#9fb4d4]">{item.rejectionReason || "-"}</td></tr>
          ))}
        </tbody></table></div>
      </div>
    </section>}
    {tab === "payments" && <section className="card p-5 md:p-7"><h2 className="font-bold text-lg mb-5">رسیدهای پرداخت</h2><div className="table-wrap"><table className="table"><thead><tr><th>ورزشکار</th><th>کلاس و ماه</th><th>مبلغ</th><th>رسید</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>{payments.map((item) => <tr key={item.id}><td><b>{item.athleteName}</b><div className="text-xs text-[#9fb4d4]" dir="ltr">{item.athletePhone}</div></td><td>{item.classTitle}<div className="text-xs text-[#9fb4d4]">{item.month}{item.sessions ? ` · ${item.sessions.toLocaleString("fa-IR")} جلسه` : ""}</div></td><td>{formatToman(item.amount)}</td><td>{item.receiptUrl ? <a className="text-[#ff7900] font-bold" target="_blank" rel="noreferrer" href={resolveMediaUrl(item.receiptUrl)}>مشاهده</a> : "-"}</td><td><span className={"status-badge status-" + item.status}>{item.status === "pending" ? "در انتظار" : item.status === "approved" ? <span className="inline-flex items-center gap-1">تایید شده <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12 5 5L20 6"/></svg></span> : "رد شده"}</span></td><td>{item.status === "pending" ? <div className="flex gap-2"><button disabled={saving} onClick={() => review(item.id, "approved")} className="text-xs bg-[#0f3326] text-[#42d68f] font-bold px-3 py-2 rounded-lg">تایید</button><button disabled={saving} onClick={() => review(item.id, "rejected")} className="text-xs bg-[#3a1f20] text-[#ff7468] font-bold px-3 py-2 rounded-lg">رد</button></div> : <span className="text-xs text-[#9fb4d4]">{formatDate(item.createdAt)}</span>}</td></tr>)}</tbody></table></div></section>}
    {tab === "athletes" && <section className="card p-5 md:p-7">
      <h2 className="font-bold text-lg mb-5">فهرست ورزشکاران</h2>
      <div className="table-wrap table-wrap-menu">
        <table className="table">
          <thead>
            <tr>
              <th>ورزشکار</th>
              <th className="text-center">شماره تماس</th>
              <th>وضعیت ثبت‌نام</th>
              <th>کلاس‌ها</th>
              <th>شهریه‌ها</th>
              <th className="text-center">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {athletes.filter((item) => item.role !== "admin").map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0e2f66] text-[#36a9ff] overflow-hidden flex items-center justify-center font-bold shrink-0">
                      {item.avatar ? <Image src={resolveMediaUrl(item.avatar)} alt={item.name} width={48} height={48} sizes="48px" className="w-full h-full object-cover" /> : item.name.slice(0, 1)}
                    </div>
                    <div>
                      <b>{item.name}</b>
                      <div className="text-xs text-[#9fb4d4]">{item.belt || "کمربند ثبت نشده"}</div>
                    </div>
                  </div>
                </td>
                <td dir="ltr" className="text-center">{item.phone}</td>
                <td>{regBadge(item.registrationStatus)}</td>
                <td>
                  {item.enrollments.length ? (
                    <button type="button" onClick={() => setSelectedAthleteClasses(item)} className="inline-flex items-center gap-1 text-[#ff7900] font-bold text-sm hover:underline">
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>
                      مشاهده ({item.enrollments.length.toLocaleString("fa-IR")})
                    </button>
                  ) : <span className="text-[#7c94b8]">-</span>}
                </td>
                <td>
                  <button type="button" onClick={() => setSelectedAthlete(item)} className="text-[#ff7900] font-bold text-sm hover:underline">مشاهده ({payments.filter((payment) => payment.userId === item.id).length.toLocaleString("fa-IR")})</button>
                </td>
                <td className="text-center">
                  <div className="relative inline-flex items-center justify-center" data-athlete-menu onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      aria-label="عملیات"
                      aria-expanded={openMenuId === item.id}
                      onClick={() => setOpenMenuId(openMenuId === item.id ? null : item.id)}
                      className="w-9 h-9 rounded-xl bg-[#0b3a78] text-[#c5d2e5] flex items-center justify-center hover:bg-[#1c477d] hover:text-[#ffffff] transition-colors"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 block" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
                    </button>
                    {openMenuId === item.id && (
                      <div className="absolute left-0 top-full mt-1.5 z-30 w-56 bg-[#082d60] border border-[#1c477d] rounded-xl shadow-[0_12px_30px_rgba(0,8,18,0.5)] py-1.5 text-right">
                        <button type="button" onClick={() => { setOpenMenuId(null); viewAthleteDocument(item.insurancePhoto, "بیمه ورزشی"); }} className="w-full px-4 py-2.5 text-sm font-semibold text-[#dce5f1] hover:bg-[#0b3a78] flex items-center gap-2">
                          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#36a9ff]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/></svg>
                          مشاهده بیمه ورزشی
                        </button>
                        <button type="button" onClick={() => { setOpenMenuId(null); viewAthleteDocument(item.medicalLetterPhoto, "نامه پزشکی"); }} className="w-full px-4 py-2.5 text-sm font-semibold text-[#dce5f1] hover:bg-[#0b3a78] flex items-center gap-2">
                          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#36a9ff]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 12h6M12 9v6"/><rect x="3" y="4" width="18" height="16" rx="2"/></svg>
                          مشاهده نامه پزشکی
                        </button>
                        <button type="button" onClick={() => { setOpenMenuId(null); void downloadAthleteAgreement(item); }} disabled={downloadingId !== null} className="w-full px-4 py-2.5 text-sm font-semibold text-[#dce5f1] hover:bg-[#0b3a78] flex items-center gap-2 disabled:opacity-60">
                          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#ffffff]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2h16v-2"/></svg>
                          مشاهده تعهد نامه
                        </button>
                        <div className="my-1 border-t border-[#153c75]" />
                        <button type="button" onClick={() => { setOpenMenuId(null); void deleteAthlete(item); }} disabled={saving} className="w-full px-4 py-2.5 text-sm font-bold text-[#ff7468] hover:bg-[#3a1f20] flex items-center gap-2 disabled:opacity-60">
                          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>
                          حذف ورزشکار
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>}
    {tab === "classes" && <section><div className="flex justify-between mb-5 items-center"><h2 className="font-bold text-lg">مدیریت کلاس‌ها</h2><button onClick={() => setEditing({ ...blankClass })} className="btn-primary !py-2.5 !px-5 !text-sm">+ کلاس جدید</button></div>{editing && <form onSubmit={saveClass} className="card p-5 md:p-7 mb-6"><h3 className="font-bold mb-5">{editing.id ? "ویرایش کلاس" : "کلاس جدید"}</h3><div className="grid md:grid-cols-2 gap-4">{classFormKeys.map((key) => { const value = editing[key]; const label = key === "price" ? (editing.feeType === "session" ? "مبلغ هر جلسه (تومان)" : "شهریه ماهانه (تومان)") : fields[key]; return <label key={key} className={key === "description" ? "md:col-span-2" : ""}><span className="input-label">{label}</span>{key === "feeType" ? <select required className="input-field" value={editing.feeType} onChange={(event) => setEditing({ ...editing, feeType: event.target.value as "monthly" | "session" })}><option value="monthly">ماهانه</option><option value="session">جلسه‌ای</option></select> : key === "description" ? <textarea required className="input-field min-h-24" value={String(value)} onChange={(event) => setEditing({ ...editing, [key]: event.target.value })} /> : <input required min={key === "capacity" || key === "price" ? 1 : undefined} type={key === "capacity" || key === "price" ? "number" : key === "color" ? "color" : "text"} className="input-field" value={String(value)} onChange={(event) => setEditing({ ...editing, [key]: key === "capacity" || key === "price" ? Number(event.target.value) : event.target.value })} />}</label>; })}</div><div className="flex gap-3 mt-5"><button disabled={saving} className="btn-primary !py-2.5">ذخیره</button><button type="button" onClick={() => setEditing(null)} className="btn-secondary !py-2.5">انصراف</button></div></form>}<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">{classes.map((item) => <article key={item.id} className="card p-5 border-t-4" style={{ borderTopColor: item.color }}><h3 className="font-bold text-lg">{item.title}</h3><p className="text-sm text-[#c5d2e5] mt-1">{item.level} · {item.coach}</p><p className="text-sm mt-4">{item.days} | {item.time}</p><p className="text-sm text-[#ff7900] font-bold mt-2">{formatToman(item.price)} {item.feeType === "session" ? "/ جلسه" : "/ ماه"} · {item.enrolledCount ?? item.enrolled ?? 0}/{item.capacity} نفر</p><div className="flex gap-2 mt-5"><button onClick={() => setEditing(toEditableClass(item))} className="btn-secondary !py-2 !px-4 !text-sm">ویرایش</button><button onClick={() => removeClass(item)} disabled={saving} className="btn-ghost !text-[#ff7468] !py-2 !px-3 disabled:opacity-50">حذف</button></div></article>)}</div></section>}
    {tab === "messages" && <section className="space-y-3">{messages.map((item) => <article key={item.id} className="card p-5 flex items-center justify-between gap-4"><div><h2 className="font-bold text-[#ffffff]">{item.name}{item.status === "new" && <span className="mr-2 text-xs bg-[#0e2f66] text-[#42d68f] px-2 py-1 rounded-full">جدید</span>}</h2><p className="text-sm text-[#9fb4d4] mt-1" dir="ltr">{item.phone}</p></div><button onClick={() => openMessage(item)} disabled={saving} className="btn-secondary !py-2 !px-4 !text-sm disabled:opacity-60">مشاهده</button></article>)}{messages.length === 0 && <div className="card p-8 text-center text-[#9fb4d4]">پیامی ثبت نشده است.</div>}</section>}
    {tab === "settings" && settings && <form onSubmit={saveSettings} className="card p-5 md:p-7 max-w-3xl"><h2 className="font-bold text-lg mb-5">اطلاعات باشگاه</h2><div className="grid md:grid-cols-2 gap-4">{(["clubName", "coachName", "mobile", "address"] as const).map((key) => <label key={key} className={key === "address" ? "md:col-span-2" : ""}><span className="input-label">{({ clubName: "نام باشگاه", coachName: "نام مربی", mobile: "موبایل", address: "آدرس" } as Record<string, string>)[key]}</span><input className="input-field" value={settings[key]} onChange={(event) => setSettings({ ...settings, [key]: event.target.value })} /></label>)}</div><button disabled={saving} className="btn-primary mt-5 !py-2.5">ذخیره تنظیمات</button></form>}
    {adminsModal && <div className="fixed inset-0 z-[120] bg-[#06152f]/60 backdrop-blur-sm p-4 flex items-center justify-center" role="dialog" aria-modal="true" aria-label="مشاهده ادمین‌ها">
      <div className="card w-full max-w-xl p-6 md:p-7 relative max-h-[85vh] overflow-y-auto">
        <button type="button" onClick={() => setAdminsModal(false)} className="absolute left-4 top-4 w-9 h-9 rounded-xl bg-[#0b3a78] text-[#9fb4d4] flex items-center justify-center hover:bg-[#1c477d] hover:text-[#ffffff] transition-colors" aria-label="بستن">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
        <div className="flex items-center gap-3 mb-5 pl-10">
          <span className="w-11 h-11 rounded-xl bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center shrink-0"><svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>
          <div><h2 className="font-extrabold text-lg text-[#ffffff]">مشاهده ادمین‌ها</h2><p className="text-xs text-[#9fb4d4] mt-1">فهرست تمام ادمین‌های باشگاه سونامی</p></div>
        </div>
        {adminsLoading ? (
          <div className="space-y-3 animate-pulse">{[0, 1, 2].map((i) => <div key={i} className="h-16 rounded-xl bg-[#0b3a78]" />)}</div>
        ) : admins.length === 0 ? (
          <p className="text-center text-[#9fb4d4] py-6">ادمینی ثبت نشده است.</p>
        ) : (
          <div className="space-y-2.5">
            {admins.map((item) => {
              const isOwner = item.phone === "09304130229";
              return (
                <div key={item.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#071a36] border border-[#1c477d] p-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#0e2f66] text-[#36a9ff] overflow-hidden flex items-center justify-center font-bold shrink-0">
                      {item.avatar ? <Image src={resolveMediaUrl(item.avatar)} alt={item.name} width={48} height={48} sizes="48px" className="w-full h-full object-cover" /> : (item.name || "ا").slice(0, 1)}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-[#ffffff] flex items-center gap-2 flex-wrap">
                        <span>{item.name}</span>
                        {isOwner && <span className="text-[11px] font-bold bg-[#33290f] text-[#ffc857] px-2 py-0.5 rounded-full">ادمین اصلی</span>}
                      </div>
                      <div className="text-xs text-[#9fb4d4] mt-0.5" dir="ltr">{item.phone}</div>
                    </div>
                  </div>
                  {!isOwner && (
                    <button type="button" onClick={() => deleteAdmin(item.id)} disabled={deletingAdminId === item.id} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[#5a2c2b] text-[#ff7468] bg-[#2e1a1c] hover:bg-[#3a1f20] transition-colors disabled:opacity-60 shrink-0" aria-label={`حذف ${item.name}`}>
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
                      <span>{deletingAdminId === item.id ? "در حال حذف..." : "حذف"}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>}
    {adminModal && <div className="fixed inset-0 z-[120] bg-[#06152f]/60 backdrop-blur-sm p-4 flex items-center justify-center" role="dialog" aria-modal="true" aria-label="اضافه کردن ادمین جدید"><div className="card w-full max-w-lg p-6 md:p-7 relative"><button type="button" onClick={() => setAdminModal(false)} className="absolute left-4 top-4 w-9 h-9 rounded-xl bg-[#0b3a78] text-[#9fb4d4] flex items-center justify-center hover:bg-[#1c477d] hover:text-[#ffffff] transition-colors" aria-label="بستن"><svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div className="flex items-center gap-3 mb-5 pl-10"><span className="w-11 h-11 rounded-xl bg-[#0e2f66] text-[#36a9ff] flex items-center justify-center shrink-0"><svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg></span><div><h2 className="font-extrabold text-lg text-[#ffffff]">اضافه کردن ادمین جدید</h2><p className="text-xs text-[#9fb4d4] mt-1">ادمین جدید می‌تواند با شماره موبایل و رمز عبور خود وارد پنل مدیریت شود.</p></div></div><form onSubmit={createAdmin} className="space-y-4"><div><label className="input-label" htmlFor="admin-name">نام و نام خانوادگی *</label><input id="admin-name" className="input-field" value={newAdmin.name} onChange={(event) => setNewAdmin({ ...newAdmin, name: event.target.value })} placeholder="مثال: طاها احمدی" required /></div><div><label className="input-label" htmlFor="admin-phone">شماره موبایل *</label><input id="admin-phone" className="input-field" dir="ltr" inputMode="numeric" value={newAdmin.phone} onChange={(event) => setNewAdmin({ ...newAdmin, phone: event.target.value.replace(/[^0-9]/g, "") })} placeholder="09123456789" required /></div><div className="grid sm:grid-cols-2 gap-4"><div><label className="input-label" htmlFor="admin-pass">رمز عبور *</label><input id="admin-pass" type="password" className="input-field" value={newAdmin.password} onChange={(event) => setNewAdmin({ ...newAdmin, password: event.target.value })} placeholder="حداقل ۸ کاراکتر" required /></div><div><label className="input-label" htmlFor="admin-confirm">تکرار رمز عبور *</label><input id="admin-confirm" type="password" className="input-field" value={newAdmin.confirm} onChange={(event) => setNewAdmin({ ...newAdmin, confirm: event.target.value })} placeholder="رمز عبور را تکرار کنید" required /></div></div><div className="flex gap-3 pt-2"><button type="submit" disabled={creatingAdmin} className="btn-primary !py-3 !text-sm">{creatingAdmin ? "در حال ثبت..." : "افزودن ادمین"}</button><button type="button" onClick={() => setAdminModal(false)} className="btn-secondary !py-3 !text-sm">انصراف</button></div></form></div></div>}
    {selectedMessage && <div className="fixed inset-0 z-[120] bg-[#06152f]/55 p-4 flex items-center justify-center" role="dialog" aria-modal="true"><div className="card w-full max-w-xl p-6 relative"><button onClick={() => setSelectedMessage(null)} className="absolute left-4 top-4 text-[#9fb4d4] text-xl" aria-label="بستن">×</button><h2 className="font-extrabold text-lg text-[#ffffff]">{selectedMessage.name}</h2><p className="text-sm text-[#9fb4d4] mt-1" dir="ltr">{selectedMessage.phone}</p><div className="mt-5 bg-[#06152f] rounded-xl p-4 leading-8 text-[#dce5f1] whitespace-pre-wrap">{selectedMessage.message}</div><button onClick={() => setSelectedMessage(null)} className="btn-primary !py-2.5 !px-5 !text-sm mt-5">بستن</button></div></div>}
    {selectedAthlete && <div className="fixed inset-0 z-[120] bg-[#06152f]/55 p-4 flex items-center justify-center" role="dialog" aria-modal="true"><div className="card w-full max-w-2xl p-6 relative max-h-[85vh] overflow-y-auto"><button onClick={() => setSelectedAthlete(null)} className="absolute left-4 top-4 text-[#9fb4d4] text-xl" aria-label="بستن">×</button><div className="flex items-center gap-3 mb-5"><div className="w-12 h-12 rounded-full bg-[#0e2f66] overflow-hidden flex items-center justify-center font-bold text-[#ff7900]">{selectedAthlete.avatar ? <Image src={resolveMediaUrl(selectedAthlete.avatar)} alt={selectedAthlete.name} width={48} height={48} sizes="48px" className="w-full h-full object-cover" /> : selectedAthlete.name.slice(0, 1)}</div><div><h2 className="font-extrabold text-lg">{selectedAthlete.name}</h2><p className="text-sm text-[#9fb4d4]" dir="ltr">{selectedAthlete.phone}</p></div></div>{payments.filter((payment) => payment.userId === selectedAthlete.id).length ? <div className="table-wrap"><table className="table"><thead><tr><th>کلاس</th><th>ماه</th><th>مبلغ</th><th>وضعیت</th><th>رسید</th></tr></thead><tbody>{payments.filter((payment) => payment.userId === selectedAthlete.id).map((payment) => <tr key={payment.id}><td>{payment.classTitle}</td><td>{payment.month}{payment.sessions ? <div className="text-xs text-[#9fb4d4]">{payment.sessions.toLocaleString("fa-IR")} جلسه</div> : ""}</td><td>{formatToman(payment.amount)}</td><td><span className={"status-badge status-" + payment.status}>{payment.status === "approved" ? <span className="inline-flex items-center gap-1">تایید شده <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12 5 5L20 6"/></svg></span> : payment.status === "pending" ? "در انتظار" : "رد شده"}</span></td><td>{payment.receiptUrl ? <a href={resolveMediaUrl(payment.receiptUrl)} target="_blank" rel="noreferrer" className="text-[#ff7900] font-bold">مشاهده</a> : "-"}</td></tr>)}</tbody></table></div> : <p className="text-[#9fb4d4] bg-[#06152f] rounded-xl p-5">این ورزشکار هنوز پرداختی ثبت نکرده است.</p>}<button onClick={() => setSelectedAthlete(null)} className="btn-primary !py-2.5 !px-5 !text-sm mt-5">بستن</button></div></div>}
    {selectedAthleteClasses && <div className="fixed inset-0 z-[120] bg-[#06152f]/55 p-4 flex items-center justify-center" role="dialog" aria-modal="true" aria-label="کلاس‌های ورزشکار">
      <div className="card w-full max-w-xl p-6 relative max-h-[85vh] overflow-y-auto">
        <button type="button" onClick={() => setSelectedAthleteClasses(null)} className="absolute left-4 top-4 w-9 h-9 rounded-xl bg-[#0b3a78] text-[#9fb4d4] flex items-center justify-center hover:bg-[#1c477d] hover:text-[#ffffff]" aria-label="بستن">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
        <div className="flex items-center gap-3 mb-5 pl-10">
          <div className="w-12 h-12 rounded-full bg-[#0e2f66] text-[#36a9ff] overflow-hidden flex items-center justify-center font-bold shrink-0">
            {selectedAthleteClasses.avatar ? <Image src={resolveMediaUrl(selectedAthleteClasses.avatar)} alt={selectedAthleteClasses.name} width={48} height={48} sizes="48px" className="w-full h-full object-cover" /> : selectedAthleteClasses.name.slice(0, 1)}
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-[#ffffff]">کلاس‌های {selectedAthleteClasses.name}</h2>
            <p className="text-sm text-[#9fb4d4]" dir="ltr">{selectedAthleteClasses.phone}</p>
          </div>
        </div>
        {selectedAthleteClasses.enrollments.length ? (
          <div className="space-y-2.5">
            {selectedAthleteClasses.enrollments.map((enrollment) => (
              <div key={enrollment.id} className="flex items-center justify-between gap-3 rounded-xl border border-[#1c477d] bg-[#071a36] px-4 py-3">
                <span className="font-bold text-[#ffffff]">{enrollment.classTitle}</span>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void removeAthleteFromClass(selectedAthleteClasses, enrollment)}
                  aria-label={`حذف از کلاس ${enrollment.classTitle}`}
                  title="حذف از این کلاس"
                  className="w-9 h-9 rounded-xl bg-[#3a1f20] text-[#ff7468] flex items-center justify-center hover:bg-[#4a2626] disabled:opacity-60 shrink-0"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[#9fb4d4] bg-[#06152f] rounded-xl p-5 text-center">این ورزشکار در هیچ کلاسی ثبت‌نام نکرده است.</p>
        )}
        <div className="flex flex-wrap justify-end gap-2 mt-5">
          <button type="button" onClick={() => { setSelectedAthleteClasses(null); void deleteAthlete(selectedAthleteClasses); }} className="bg-[#3a1f20] text-[#ff7468] font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-[#4a2626] disabled:opacity-60" disabled={saving}>حذف کامل ورزشکار</button>
          <button type="button" onClick={() => setSelectedAthleteClasses(null)} className="btn-secondary !py-2.5 !px-5 !text-sm">بستن</button>
        </div>
      </div>
    </div>}
  </div></main>;
}

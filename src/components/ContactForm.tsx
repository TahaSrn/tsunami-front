"use client";

import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const submittingRef = useRef(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;
    setLoading(true);
    try {
      await api("/api/contact", { method: "POST", json: { name, phone, message } });
      toast.success("پیام شما با موفقیت ثبت شد. در اسرع وقت با شما تماس می‌گیریم.");
      setName("");
      setPhone("");
      setMessage("");
    } catch (err: any) {
      toast.error(err.message || "خطا در ارسال پیام. اتصال به سرور را بررسی کنید.");
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="input-label" htmlFor="cname">
            <span className="inline-flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#36a9ff] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0" />
              </svg>
              نام و نام خانوادگی
            </span>
          </label>
          <input id="cname" className="input-field" value={name} onChange={(e) => setName(e.target.value)} required placeholder="نام شما" />
        </div>
        <div>
          <label className="input-label" htmlFor="cphone">
            <span className="inline-flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#36a9ff] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="2" width="14" height="20" rx="2" />
                <path d="M10 18h4" />
              </svg>
              شماره تماس
            </span>
          </label>
          <input id="cphone" className="input-field" value={phone} onChange={(e) => setPhone(e.target.value)} required dir="ltr" inputMode="tel" placeholder="0912..." />
        </div>
      </div>
      <div>
        <label className="input-label" htmlFor="cmsg">
          <span className="inline-flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#ff9633] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
              <path d="M8 9h8M8 13h5" />
            </svg>
            متن پیام
          </span>
        </label>
        <textarea id="cmsg" className="input-field min-h-[160px] resize-y" value={message} onChange={(e) => setMessage(e.target.value)} required placeholder="سوال یا پیام خود را بنویسید..." />
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="flex items-center gap-2 text-xs text-[#9fb4d4] leading-6">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#42d68f] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          اطلاعات شما نزد ما محفوظ است.
        </p>
        <button type="submit" className="btn-primary w-full sm:w-auto !px-8" disabled={loading}>
          {loading ? (
            "در حال ارسال..."
          ) : (
            <>
              ارسال پیام
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

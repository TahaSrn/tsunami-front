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
          <label className="input-label" htmlFor="cname">نام و نام خانوادگی</label>
          <input id="cname" className="input-field" value={name} onChange={(e) => setName(e.target.value)} required placeholder="نام شما" />
        </div>
        <div>
          <label className="input-label" htmlFor="cphone">شماره تماس</label>
          <input id="cphone" className="input-field" value={phone} onChange={(e) => setPhone(e.target.value)} required dir="ltr" placeholder="0912..." />
        </div>
      </div>
      <div>
        <label className="input-label" htmlFor="cmsg">متن پیام</label>
        <textarea id="cmsg" className="input-field min-h-[140px] resize-y" value={message} onChange={(e) => setMessage(e.target.value)} required placeholder="سوال یا پیام خود را بنویسید..." />
      </div>
      <button type="submit" className="btn-primary" disabled={loading}>{loading ? "در حال ارسال..." : "ارسال پیام"}</button>
    </form>
  );
}
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@/lib/auth";
import { OtpInput, type OtpStatus } from "@/components/OtpInput";

const PHONE_PATTERN = /^09\d{9}$/;

export default function RegisterPage() {
  const { user, ready, register, requestOtp } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"info" | "code">("info");
  const [codeLength, setCodeLength] = useState(6);
  const [cooldown, setCooldown] = useState(0);
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<OtpStatus>("idle");
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    if (ready && user && status !== "success") router.replace("/dashboard");
  }, [ready, user, router, status]);

  useEffect(() => {
    if (status !== "error") return;
    const clearTimer = window.setTimeout(() => setCode(""), 700);
    const idleTimer = window.setTimeout(() => {
      setStatus("idle");
      setErrorText("");
    }, 2300);
    return () => {
      window.clearTimeout(clearTimer);
      window.clearTimeout(idleTimer);
    };
  }, [status]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const sendCode = async () => {
    if (!form.name.trim()) {
      toast.error("نام و نام خانوادگی الزامی است.");
      return;
    }
    if (!PHONE_PATTERN.test(form.phone.trim())) {
      toast.error("شماره موبایل معتبر نیست. مثال: 09123456789");
      return;
    }
    setSending(true);
    const res = await requestOtp(form.phone.trim(), "register");
    setSending(false);
    if (!res.ok) {
      toast.error(res.error || "خطا در ارسال کد تایید.");
      return;
    }
    setCode("");
    setStatus("idle");
    setErrorText("");
    setCodeLength(res.codeLength || 6);
    setCooldown(res.resendAfter ?? 60);
    setStep("code");
    toast.success("کد تایید به شماره موبایل شما ارسال شد.");
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "info") {
      await sendCode();
      return;
    }
    if (!code.trim()) {
      toast.error("کد تایید را وارد کنید.");
      return;
    }
    setLoading(true);
    setStatus("loading");
    setErrorText("");
    const res = await register({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      code: code.trim(),
    });
    if (!res.ok) {
      const message = res.error || "خطا در ثبت‌نام.";
      setLoading(false);
      setStatus("error");
      setErrorText(message);
      toast.error(message);
      return;
    }
    toast.success("حساب کاربری با موفقیت ساخته شد.");
    setStatus("success");
    window.setTimeout(() => router.push("/dashboard"), 1050);
  };

  return (
    <main className="flex-1 bg-[#06152f] py-10 md:py-16">
      <div className="container-page">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-[#ff7900] font-bold mb-6 hover:underline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rotate-180"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              بازگشت به خانه
            </Link>
            <h1 className="text-3xl font-extrabold text-[#ffffff] mb-2">عضویت در باشگاه سونامی</h1>
            <p className="text-[#c5d2e5]">حساب کاربری خود را بسازید و مدیریت باشگاهی را شروع کنید.</p>
          </div>

          <div className="card p-7 md:p-9">
            <form onSubmit={onSubmit} className="space-y-5">
              {step === "info" ? (
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="input-label" htmlFor="name">نام و نام خانوادگی <span className="text-[#ff7468]">*</span></label>
                    <input id="name" className="input-field" placeholder="مثال: علی محمدی" value={form.name} onChange={set("name")} required />
                  </div>
                  <div>
                    <label className="input-label" htmlFor="phone">شماره موبایل <span className="text-[#ff7468]">*</span></label>
                    <input id="phone" className="input-field" type="tel" inputMode="tel" placeholder="09123456789" value={form.phone} onChange={set("phone")} required dir="ltr" />
                  </div>
                  <div>
                    <label className="input-label" htmlFor="email">ایمیل (اختیاری)</label>
                    <input id="email" className="input-field" type="email" placeholder="name@example.com" value={form.email} onChange={set("email")} dir="ltr" />
                  </div>
                </div>
              ) : (
                <>
                  <div className="rounded-xl border border-[#1c477d] bg-[#0e2f66] px-4 py-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-[#c5d2e5]">نام و نام خانوادگی:</span>
                      <span className="font-bold text-[#ffffff]">{form.name.trim()}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-[#c5d2e5]">شماره موبایل:</span>
                      <span className="font-bold text-[#ffffff]" dir="ltr">{form.phone.trim()}</span>
                    </div>
                  </div>
                  <div>
                    <label className="input-label" htmlFor="register-otp">کد تایید</label>
                    <OtpInput
                      name="register-otp"
                      value={code}
                      onChange={(next) => {
                        setCode(next);
                        if (status === "error") {
                          setStatus("idle");
                          setErrorText("");
                        }
                      }}
                      length={codeLength}
                      status={status}
                      disabled={loading}
                      ariaLabel="کد تایید ثبت‌نام"
                    />
                  </div>
                  <div className="min-h-6">
                    {status === "error" && errorText ? (
                      <p className="fade-up flex items-center gap-1.5 text-sm font-bold text-[#ff8a80]">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 8v5M12 16.5v.01" />
                        </svg>
                        {errorText}
                      </p>
                    ) : status === "success" ? (
                      <p className="fade-up flex items-center gap-1.5 text-sm font-bold text-[#42d68f]">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12.5l4.2 4.2L19 7" />
                        </svg>
                        کد تایید شد؛ در حال ساخت حساب کاربری...
                      </p>
                    ) : status === "loading" ? (
                      <p className="text-sm font-semibold text-[#9fb4d4]">در حال بررسی کد...</p>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => { setStep("info"); setCode(""); setStatus("idle"); setErrorText(""); setCooldown(0); }}
                      disabled={loading}
                      className="text-sm font-bold text-[#7cc0ff] hover:underline disabled:text-[#7c94b8] disabled:no-underline disabled:cursor-not-allowed"
                    >
                      ویرایش اطلاعات
                    </button>
                    <button
                      type="button"
                      onClick={sendCode}
                      disabled={cooldown > 0 || sending || loading}
                      className="text-sm font-bold text-[#ff7900] hover:underline disabled:text-[#7c94b8] disabled:no-underline disabled:cursor-not-allowed"
                    >
                      {sending
                        ? "در حال ارسال..."
                        : cooldown > 0
                          ? `ارسال مجدد کد تا ${cooldown.toLocaleString("fa-IR")} ثانیه`
                          : "ارسال مجدد کد"}
                    </button>
                  </div>
                </>
              )}

              <p className="text-xs text-[#9fb4d4] leading-6">
                با ثبت‌نام، حساب کاربری شما ساخته می‌شود. پس از ورود باید پروفایل را با اطلاعات فردی، عکس بیمه ورزشی، عکس نامه پزشکی و تعهدنامه تکمیل کنید؛ پس از تأیید ادمین می‌توانید در کلاس‌ها ثبت‌نام نمایید.
              </p>

              <button type="submit" className="btn-primary w-full !py-3.5" disabled={sending || loading}>
                {step === "info"
                  ? sending ? "در حال ارسال کد..." : "ارسال کد تایید"
                  : status === "success"
                    ? "تایید شد؛ در حال انتقال..."
                    : loading ? "در حال ساخت حساب..." : "ایجاد حساب کاربری"}
              </button>
            </form>

            <p className="text-center text-sm text-[#c5d2e5] mt-6">
              قبلاً ثبت‌نام کرده‌اید؟{" "}
              <Link href="/login" className="text-[#ff7900] font-bold hover:underline">وارد شوید</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

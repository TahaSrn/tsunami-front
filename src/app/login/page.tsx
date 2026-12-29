"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@/lib/auth";
import { OtpInput, type OtpStatus } from "@/components/OtpInput";

const PHONE_PATTERN = /^09\d{9}$/;

export default function LoginPage() {
  const { user, ready, login, requestOtp } = useAuth();
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [codeLength, setCodeLength] = useState(6);
  const [cooldown, setCooldown] = useState(0);
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<OtpStatus>("idle");
  const [errorText, setErrorText] = useState("");

  const reset = () => {
    setPhone("");
    setCode("");
    setStep("phone");
    setCodeLength(6);
    setCooldown(0);
    setSending(false);
    setLoading(false);
    setStatus("idle");
    setErrorText("");
  };

  useEffect(() => {
    if (ready && user && status !== "success") router.replace(user.role === "admin" ? "/admin" : "/dashboard");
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
    if (ready && !user) reset();
  }, [ready, user]);

  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) reset();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const sendCode = async () => {
    const normalized = phone.trim();
    if (!PHONE_PATTERN.test(normalized)) {
      toast.error("شماره موبایل معتبر نیست. مثال: 09123456789");
      return;
    }
    setSending(true);
    const res = await requestOtp(normalized, "login");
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
    if (step === "phone") {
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
    const res = await login(phone.trim(), code.trim());
    if (!res.ok) {
      const message = res.error || "خطا در ورود.";
      setLoading(false);
      setStatus("error");
      setErrorText(message);
      toast.error(message);
      return;
    }
    setStatus("success");
    toast.success("با موفقیت وارد شدید.");
    window.setTimeout(() => router.push(res.role === "admin" ? "/admin" : "/dashboard"), 1050);
  };

  return (
    <main className="flex-1 bg-[#06152f] py-10 md:py-16">
      <div className="container-page">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-[#ff7900] font-bold mb-6 hover:underline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rotate-180"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              بازگشت به خانه
            </Link>
            <h1 className="text-3xl font-extrabold text-[#ffffff] mb-2">ورود به حساب کاربری</h1>
            <p className="text-[#c5d2e5]">به پنل باشگاهی خودتون خوش آمدید.</p>
          </div>

          <div className="card p-7 md:p-9">
            <form onSubmit={onSubmit} className="space-y-5" autoComplete="off">
              {step === "phone" ? (
                <div>
                  <label className="input-label" htmlFor="phone">شماره موبایل</label>
                  <input id="phone" name="login-phone" autoComplete="off" className="input-field" type="tel" inputMode="tel" placeholder="مثال: 09123456789" value={phone} onChange={(e) => setPhone(e.target.value)} required dir="ltr" />
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[#1c477d] bg-[#0e2f66] px-4 py-3">
                    <span className="text-sm text-[#c5d2e5]">کد تایید ارسال‌شده به:</span>
                    <span className="font-bold text-[#ffffff]" dir="ltr">{phone.trim()}</span>
                  </div>
                  <div>
                    <label className="input-label" htmlFor="login-otp">کد تایید</label>
                    <OtpInput
                      name="login-otp"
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
                      ariaLabel="کد تایید ورود"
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
                        کد تایید شد؛ در حال انتقال به پنل...
                      </p>
                    ) : status === "loading" ? (
                      <p className="text-sm font-semibold text-[#9fb4d4]">در حال بررسی کد...</p>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => { setStep("phone"); setCode(""); setStatus("idle"); setErrorText(""); setCooldown(0); }}
                      disabled={loading}
                      className="text-sm font-bold text-[#7cc0ff] hover:underline disabled:text-[#7c94b8] disabled:no-underline disabled:cursor-not-allowed"
                    >
                      ویرایش شماره موبایل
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
              <button type="submit" className="btn-primary w-full !py-3.5" disabled={sending || loading}>
                {step === "phone"
                  ? sending ? "در حال ارسال کد..." : "دریافت کد تایید"
                  : status === "success"
                    ? "تایید شد؛ در حال ورود..."
                    : loading ? "در حال ورود..." : "ورود"}
              </button>
            </form>

            <p className="text-center text-sm text-[#c5d2e5] mt-6">
              حساب کاربری ندارید؟{" "}
              <Link href="/register" className="text-[#ff7900] font-bold hover:underline">ثبت‌نام کنید</Link>
            </p>
          </div>

          <div className="mt-6 bg-[#0e2f66] border border-[#1c477d] rounded-2xl p-4 text-sm text-[#b9cbe3] leading-7">
            <span className="font-bold">راهنما:</span> کد تایید به شماره موبایل شما پیامک می‌شود و ۲ دقیقه اعتبار دارد؛ پس از دریافت، آن را وارد کنید و دکمه ورود را بزنید.
          </div>
        </div>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const { user, ready, login } = useAuth();
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ready && user) router.replace(user.role === "admin" ? "/admin" : "/dashboard");
  }, [ready, user, router]);

  useEffect(() => {
    if (ready && !user) {
      setPhone("");
      setPassword("");
      setLoading(false);
    }
  }, [ready, user]);

  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        setPhone("");
        setPassword("");
        setLoading(false);
      }
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await login(phone, password);
    if (!res.ok) {
      toast.error(res.error || "خطا در ورود.");
      setLoading(false);
      return;
    }
    setPhone("");
    setPassword("");
    setLoading(false);
    toast.success("با موفقیت وارد شدید.");
    router.push(res.role === "admin" ? "/admin" : "/dashboard");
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
              <div>
                <label className="input-label" htmlFor="phone">شماره موبایل</label>
                <input id="phone" name="login-phone" autoComplete="off" className="input-field" type="tel" inputMode="tel" placeholder="مثال: 09123456789" value={phone} onChange={(e) => setPhone(e.target.value)} required dir="ltr" />
              </div>
              <div>
                <label className="input-label" htmlFor="password">رمز عبور</label>
                <input id="password" name="login-password" autoComplete="new-password" className="input-field" type="password" placeholder="رمز عبور خود را وارد کنید" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn-primary w-full !py-3.5" disabled={loading}>
                {loading ? "در حال ورود..." : "ورود"}
              </button>
            </form>

            <p className="text-center text-sm text-[#c5d2e5] mt-6">
              حساب کاربری ندارید؟{" "}
              <Link href="/register" className="text-[#ff7900] font-bold hover:underline">ثبت‌نام کنید</Link>
            </p>
          </div>

          <div className="mt-6 bg-[#0e2f66] border border-[#1c477d] rounded-2xl p-4 text-sm text-[#b9cbe3] leading-7">
            <span className="font-bold">راهنما:</span> ورود با شماره موبایل و رمز عبوری که هنگام ثبت‌نام انتخاب کرده‌اید انجام می‌شود.
          </div>
        </div>
      </div>
    </main>
  );
}

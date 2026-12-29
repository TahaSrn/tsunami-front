"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@/lib/auth";

export default function RegisterPage() {
  const { user, ready, register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ready && user) router.replace("/dashboard");
  }, [ready, user, router]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 8) {
      toast.error("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return;
    }
    if (form.password !== form.confirm) {
      toast.error("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }
    if (!/^09\d{9}$/.test(form.phone.trim())) {
      toast.error("شماره موبایل معتبر نیست. مثال: 09123456789");
      return;
    }
    setLoading(true);
    const res = await register({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      password: form.password,
    });
    if (!res.ok) {
      toast.error(res.error || "خطا در ثبت‌نام.");
      setLoading(false);
      return;
    }
    toast.success("حساب کاربری با موفقیت ساخته شد.");
    router.push("/dashboard");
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
                <div>
                  <label className="input-label" htmlFor="password">رمز عبور <span className="text-[#ff7468]">*</span></label>
                  <input id="password" className="input-field" type="password" placeholder="حداقل ۸ کاراکتر" value={form.password} onChange={set("password")} required />
                </div>
                <div>
                  <label className="input-label" htmlFor="confirm">تکرار رمز عبور <span className="text-[#ff7468]">*</span></label>
                  <input id="confirm" className="input-field" type="password" placeholder="رمز عبور را دوباره وارد کنید" value={form.confirm} onChange={set("confirm")} required />
                </div>
              </div>

              <p className="text-xs text-[#9fb4d4] leading-6">
                با ثبت‌نام، حساب کاربری شما ساخته می‌شود. پس از ورود باید پروفایل را با اطلاعات فردی، عکس بیمه ورزشی، عکس نامه پزشکی و تعهدنامه تکمیل کنید؛ پس از تأیید ادمین می‌توانید در کلاس‌ها ثبت‌نام نمایید.
              </p>

              <button type="submit" className="btn-primary w-full !py-3.5" disabled={loading}>
                {loading ? "در حال ساخت حساب..." : "ایجاد حساب کاربری"}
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
"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, apiUrl, getToken, setToken } from "./api";

export type User = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  birthDate?: string;
  nationalId?: string;
  gender?: "male" | "female" | "";
  emergencyContact?: string;
  address?: string;
  belt?: string;
  avatar?: string;
  bio?: string;
  role?: "admin" | "athlete";
  insurancePhoto?: string;
  medicalLetterPhoto?: string;
  agreementAccepted?: boolean;
  hasPassword?: boolean;
  registrationStatus?: "incomplete" | "pending" | "approved" | "rejected";
  rejectionReason?: string;
  submittedAt?: string;
  reviewedAt?: string;
};

export type ClassItem = {
  id: string;
  title: string;
  level: string;
  coach: string;
  days: string;
  time: string;
  capacity: number;
  enrolled?: number;
  enrolledCount?: number;
  remaining?: number;
  price: number;
  feeType?: "monthly" | "session";
  ageRange: string;
  description: string;
  color: string;
};

export type Enrollment = {
  id: string;
  userId: string;
  classId: string;
  enrolledAt?: string;
  createdAt?: string;
  status?: string;
};

export type Payment = {
  id: string;
  userId: string;
  amount: number;
  sessions?: number;
  month: string;
  monthKey?: number;
  classId?: string;
  description?: string;
  receiptName?: string;
  receiptUrl?: string;
  receiptData?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

export type ProfileFiles = {
  avatar?: File | null;
  insurancePhoto?: File | null;
  medicalLetterPhoto?: File | null;
};

type AuthContextType = {
  user: User | null;
  users: User[];
  enrollments: Enrollment[];
  payments: Payment[];
  ready: boolean;
  login: (phone: string, code: string) => Promise<{ ok: boolean; error?: string; role?: User["role"] }>;
  register: (data: { name: string; phone: string; code: string; email?: string }) => Promise<{ ok: boolean; error?: string }>;
  requestOtp: (phone: string, purpose: "register" | "login") => Promise<{ ok: boolean; error?: string; resendAfter?: number; expiresIn?: number; codeLength?: number }>;
  logout: () => void;
  refresh: () => Promise<void>;
  updateProfile: (patch: Partial<User>, files?: ProfileFiles, removeAvatar?: boolean) => Promise<{ ok: boolean; error?: string }>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ ok: boolean; error?: string }>;
  enrollClass: (classId: string) => Promise<{ ok: boolean; error?: string }>;
  unenrollClass: (classId: string) => Promise<void>;
  addPayment: (p: { amount: number; month: string; classId: string; sessions?: number; description?: string; receiptFile: File }) => Promise<{ ok: boolean; error?: string }>;
};

let loggingOutInProgress = false;

export function isLoggingOutSession() {
  return loggingOutInProgress;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [ready, setReady] = useState(false);

  const loadAll = async () => {
    const token = getToken();
    if (!token) {
      setUser(null);
      setEnrollments([]);
      setPayments([]);
      setReady(true);
      return;
    }
    try {
      const me = await api<{ user: User }>("/api/auth/me", { auth: true });
      const [enr, pays] = await Promise.all([
        api<Enrollment[]>("/api/enrollments", { auth: true }),
        api<Payment[]>("/api/payments", { auth: true }),
      ]);
      setUser(me.user);
      setEnrollments(enr);
      setPayments(pays);
    } catch {
      setToken(null);
      setUser(null);
      setEnrollments([]);
      setPayments([]);
    } finally {
      setReady(true);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const requestOtp = async (phone: string, purpose: "register" | "login") => {
    try {
      const res = await api<{ ok: boolean; resendAfter: number; expiresIn: number; codeLength: number }>("/api/auth/otp/request", {
        method: "POST",
        json: { phone, purpose },
      });
      return { ok: true, resendAfter: res.resendAfter, expiresIn: res.expiresIn, codeLength: res.codeLength };
    } catch (e: any) {
      return { ok: false, error: e.message || "خطا در ارسال کد تایید" };
    }
  };

  const login = async (phone: string, code: string) => {
    try {
      const res = await api<{ token: string; user: User }>("/api/auth/login", { method: "POST", json: { phone, code } });
      setToken(res.token);
      setUser(res.user);
      const [enr, pays] = await Promise.all([
        api<Enrollment[]>("/api/enrollments", { auth: true }),
        api<Payment[]>("/api/payments", { auth: true }),
      ]);
      setEnrollments(enr);
      setPayments(pays);
      return { ok: true, role: res.user.role };
    } catch (e: any) {
      return { ok: false, error: e.message || "خطا در ورود" };
    }
  };

  const register = async (data: { name: string; phone: string; code: string; email?: string }) => {
    try {
      const res = await api<{ token: string; user: User }>("/api/auth/register", { method: "POST", json: data });
      setToken(res.token);
      setUser(res.user);
      setEnrollments([]);
      setPayments([]);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: e.message || "خطا در ثبت‌نام" };
    }
  };

  const logout = () => {
    if (loggingOutInProgress) return;
    loggingOutInProgress = true;
    setToken(null);
    setUser(null);
    setEnrollments([]);
    setPayments([]);
    window.setTimeout(() => { loggingOutInProgress = false; }, 2000);
  };

  const refresh = async () => {
    await loadAll();
  };

  const updateProfile = async (patch: Partial<User>, files?: ProfileFiles, removeAvatar?: boolean) => {
    try {
      const fd = new FormData();
      Object.entries(patch).forEach(([k, v]) => {
        if (v !== undefined && v !== null && k !== "avatar") fd.append(k, String(v));
      });
      if (files?.avatar) fd.append("avatar", files.avatar);
      if (files?.insurancePhoto) fd.append("insurancePhoto", files.insurancePhoto);
      if (files?.medicalLetterPhoto) fd.append("medicalLetterPhoto", files.medicalLetterPhoto);
      if (removeAvatar) fd.append("removeAvatar", "true");
      const res = await api<{ user: User }>("/api/profile", { method: "PUT", auth: true, formData: fd });
      setUser(res.user);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: e.message || "خطا در ذخیره اطلاعات" };
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    try {
      await api("/api/profile/password", { method: "PUT", auth: true, json: { currentPassword, newPassword } });
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: e.message || "خطا در تغییر رمز عبور" };
    }
  };

  const enrollClass = async (classId: string) => {
    try {
      const item = await api<Enrollment>("/api/enrollments", { method: "POST", auth: true, json: { classId } });
      setEnrollments((prev) => [...prev, item]);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: e.message || "خطا در ثبت‌نام کلاس" };
    }
  };

  const unenrollClass = async (classId: string) => {
    try {
      await api(`/api/enrollments/${classId}`, { method: "DELETE", auth: true });
      setEnrollments((prev) => prev.filter((e) => !(e.classId === classId && e.userId === user?.id)));
    } catch {
      // ignore
    }
  };

  const addPayment = async (p: { amount: number; month: string; classId: string; sessions?: number; description?: string; receiptFile: File }) => {
    try {
      const fd = new FormData();
      fd.append("amount", String(p.amount));
      fd.append("month", p.month);
      fd.append("classId", p.classId);
      if (p.sessions) fd.append("sessions", String(p.sessions));
      fd.append("description", p.description || "");
      fd.append("receipt", p.receiptFile);
      const item = await api<Payment>("/api/payments", { method: "POST", auth: true, formData: fd });
      setPayments((prev) => [item, ...prev]);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: e.message || "خطا در ثبت پرداخت" };
    }
  };

  const value = useMemo(
    () => ({ user, users: [], enrollments, payments, ready, login, register, requestOtp, logout, refresh, updateProfile, changePassword, enrollClass, unenrollClass, addPayment }),
    [user, enrollments, payments, ready]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function formatToman(n: number) {
  return n.toLocaleString("fa-IR") + " تومان";
}

export function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return iso;
  }
}

export function resolveMediaUrl(url?: string) {
  if (!url) return "";
  return apiUrl(url);
}

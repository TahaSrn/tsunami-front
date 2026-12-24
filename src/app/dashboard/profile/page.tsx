"use client";

import { useAuth } from "@/lib/auth";
import { DashboardShell } from "@/components/DashboardShell";
import { ProfileEditor } from "@/components/ProfileEditor";

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return <DashboardShell title="پروفایل من"><div /></DashboardShell>;
  return (
    <DashboardShell title="پروفایل من" subtitle="اطلاعات فردی، عکس و رمز عبور خود را مشاهده و ویرایش کنید.">
      <ProfileEditor redirectTo="/dashboard" />
    </DashboardShell>
  );
}
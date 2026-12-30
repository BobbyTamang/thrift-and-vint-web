import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import LoginForm from "@/components/auth/LoginForm";
import SocialButtons from "@/components/SocialButtons";

export const metadata: Metadata = { title: "Log in | Thrift & Vint" };

export default function Page() {
  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your account.">
      <LoginForm />
      <SocialButtons />
      <p className="text-sm">
        New here?{" "}
        <Link href="/register" className="font-semibold underline">
          Sign up
        </Link>
      </p>
    </AuthShell>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";
import SocialButtons from "@/components/SocialButtons";

export const metadata: Metadata = { title: "Sign up | Thrift & Vint" };

export default function Page() {
  return (
    <AuthShell title="Join the shop" subtitle="Create your account.">
      <RegisterForm />
      <SocialButtons />
      <p className="text-sm">
        Already a member?{" "}
        <Link href="/login" className="font-semibold underline">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}

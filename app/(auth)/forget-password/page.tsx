import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import ForgetPasswordForm from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = { title: "Forgot password | Thrift & Vint" };

export default function Page() {
  return (
    <AuthShell title="Forgot password?" subtitle="We'll send you reset instructions.">
      <ForgetPasswordForm />
      <p className="text-sm">
        
        <Link href="/login" className="font-semibold underline">
          Back to log in
        </Link>
      </p>
    </AuthShell>
  );
}

"use client";

import Link from "next/link";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";
import { LoginDto } from "@/lib/dto/login.dto";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginDto>({
    resolver: classValidatorResolver(LoginDto),
    defaultValues: { email: "", password: "" },
  });

  // Runs only when every validation rule passes.
  const onSubmit = () => {
    alert("Ready to send to backend");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <FormField
        label="Email"
        type="email"
        autoComplete="email"
        registration={register("email")}
        error={errors.email?.message}
      />
      <FormField
        label="Password"
        type="password"
        autoComplete="current-password"
        registration={register("password")}
        error={errors.password?.message}
      />
      <div className="text-right text-sm">
        <Link href="/forget-password" className="text-stone-700 hover:underline">
          Forgot password?
        </Link>
      </div>
      <SubmitButton>Sign in</SubmitButton>
    </form>
  );
}

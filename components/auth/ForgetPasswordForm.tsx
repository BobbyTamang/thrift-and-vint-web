"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";

export default function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ForgetPasswordDto>({
    resolver: classValidatorResolver(ForgetPasswordDto),
    defaultValues: { email: "" },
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
      <SubmitButton>Reset password</SubmitButton>
    </form>
  );
}

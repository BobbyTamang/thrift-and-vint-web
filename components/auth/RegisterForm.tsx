"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";
import { RegisterDto } from "@/lib/dto/register.dto";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver: classValidatorResolver(RegisterDto),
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
        autoComplete="new-password"
        registration={register("password")}
        error={errors.password?.message}
      />
      <SubmitButton>Sign up</SubmitButton>
    </form>
  );
}

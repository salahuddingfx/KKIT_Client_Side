"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { authApi } from "@/services/api";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const resetSchema = zod
  .object({
    otp: zod.string().min(4, "Token must be at least 4 characters"),
    password: zod.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: zod.string().min(6, "Confirm password must match"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetForm = zod.infer<typeof resetSchema>;

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetForm>({
    resolver: zodResolver(resetSchema),
  });

  const onSubmit = async (data: ResetForm) => {
    try {
      const response = await authApi.resetPassword(data.otp, data.password);
      if (response.success) {
        toast.success("Password reset successfully!", {
          description: "You can now log in with your new credentials.",
        });
        router.push("/login");
      } else {
        throw new Error(response.message || "Failed to reset password");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to reset password. Please try again.");
    }
  };

  return (
    <div className="py-24 bg-background flex items-center justify-center min-h-[80vh]">
      <Container className="max-w-md text-left">
        <div className="p-8 border border-border bg-card rounded-3xl shadow-xs space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="font-heading font-black text-2xl text-foreground">Reset Password</h1>
            <p className="text-xs text-muted-foreground font-semibold">
              {email ? `Enter the reset token sent to ${email}.` : "Enter your reset code and configure a new password."}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <span className="text-xxs font-bold text-muted-foreground uppercase font-semibold">Reset Token Code</span>
              <Input placeholder="Enter token from email" error={errors.otp?.message} {...register("otp")} />
            </div>

            <div className="space-y-1">
              <span className="text-xxs font-bold text-muted-foreground uppercase font-semibold">New Password</span>
              <Input type="password" placeholder="••••••••" error={errors.password?.message} {...register("password")} />
            </div>

            <div className="space-y-1">
              <span className="text-xxs font-bold text-muted-foreground uppercase font-semibold">Confirm Password</span>
              <Input type="password" placeholder="••••••••" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full justify-center cursor-pointer font-bold">
              Update Password
            </Button>
          </form>
        </div>
      </Container>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="py-24 bg-background flex items-center justify-center min-h-[80vh]">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    }>
      <ResetPasswordContent />
    </Suspense>
  );
}

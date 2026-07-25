"use client";

import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { toast } from "sonner";
import { authApi } from "@/services/api";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const otpSchema = zod.object({
  code: zod.string().length(6, "OTP code must be exactly 6 digits"),
});

type OtpForm = zod.infer<typeof otpSchema>;

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpForm>({
    resolver: zodResolver(otpSchema),
  });

  const onSubmit = async (data: OtpForm) => {
    if (!email) {
      toast.error("Email not found. Please register again.");
      return;
    }

    try {
      const response = await authApi.verifyRegister({
        email,
        otp: data.code,
      });

      if (response.success) {
        toast.success("Account successfully verified!", {
          description: "You can now sign in to configure your profile.",
        });
        router.push("/login");
      } else {
        throw new Error(response.message || "Invalid OTP code");
      }
    } catch (err: any) {
      toast.error(err.message || "Verification failed. Please try again.");
    }
  };

  return (
    <div className="py-24 bg-background flex items-center justify-center min-h-[80vh]">
      <Container className="max-w-md text-left">
        <div className="p-8 border border-border bg-card rounded-3xl shadow-xs space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="font-heading font-black text-2xl text-foreground">Verify OTP</h1>
            <p className="text-xs text-muted-foreground">
              Enter the 6-digit code sent to {email || "your email"}.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <span className="text-xxs font-bold text-muted-foreground uppercase">6-Digit Code</span>
              <Input placeholder="123456" error={errors.code?.message} {...register("code")} />
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full justify-center">
              Verify Code
            </Button>
          </form>
        </div>
      </Container>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={
      <div className="py-24 bg-background flex items-center justify-center min-h-[80vh]">
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    }>
      <VerifyOtpContent />
    </Suspense>
  );
}

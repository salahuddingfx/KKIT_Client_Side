"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { toast } from "sonner";
import { authApi } from "@/services/api";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const forgotSchema = zod.object({
  email: zod.string().email("Please enter a valid email address"),
});

type ForgotForm = zod.infer<typeof forgotSchema>;

export default function ForgotPasswordPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotForm>({
    resolver: zodResolver(forgotSchema),
  });

  const onSubmit = async (data: ForgotForm) => {
    try {
      const response = await authApi.forgotPassword(data.email);
      if (response.success) {
        toast.success("Reset code dispatched!", {
          description: `Check your inbox at ${data.email}`,
        });
        router.push(`/reset-password?email=${encodeURIComponent(data.email)}`);
      } else {
        throw new Error(response.message || "Failed to send reset link");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to send reset code. Please try again.");
    }
  };

  return (
    <div className="py-24 bg-background flex items-center justify-center min-h-[80vh]">
      <Container className="max-w-md text-left">
        <div className="p-8 border border-border bg-card rounded-3xl shadow-xs space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="font-heading font-black text-2xl text-foreground">Forgot Password</h1>
            <p className="text-xs text-muted-foreground font-semibold">Enter your email to request a reset ticket.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <span className="text-xxs font-bold text-muted-foreground uppercase font-semibold">Email Address</span>
              <Input type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full justify-center cursor-pointer font-bold">
              Send Reset Link
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground font-semibold">
            Remembered your password?{" "}
            <Link href="/login" className="text-accent hover:underline font-bold">
              Sign in
            </Link>
            .
          </p>
        </div>
      </Container>
    </div>
  );
}

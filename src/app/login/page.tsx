"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useAppDispatch } from "@/redux/store";
import { loginStart, loginSuccess, loginFailure } from "@/redux/slices/authSlice";
import { authApi } from "@/services/api";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const loginSchema = zod.object({
  email: zod.string().email("Please enter a valid email address"),
  password: zod.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = zod.infer<typeof loginSchema>;

async function getBrowserFingerprint(): Promise<string> {
  const components = [
    navigator.userAgent,
    navigator.language,
    screen.colorDepth.toString(),
    screen.width + "x" + screen.height,
    new Date().getTimezoneOffset().toString(),
    navigator.hardwareConcurrency?.toString() || "0",
    navigator.platform,
  ];
  const raw = components.join("|||");
  const encoder = new TextEncoder();
  const data = encoder.encode(raw);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("from") || searchParams.get("redirect") || "/dashboard";
  const dispatch = useAppDispatch();
  
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [credentials, setCredentials] = useState<LoginForm | null>(null);
  const [otpCode, setOtpCode] = useState("");
  const [verifyingOtp, setVerifyingOtp] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onCredentialsSubmit = async (data: LoginForm) => {
    dispatch(loginStart());
    try {
      const response = await authApi.login({
        email: data.email,
        password: data.password,
      });

      if (response.success && response.data.otpRequired) {
        toast.success("OTP code sent to your email!");
        setCredentials(data);
        setStep("otp");
      } else {
        throw new Error(response.message || "Failed to initiate login");
      }
    } catch (err: any) {
      const errMsg = err.message || "Invalid email or password";
      dispatch(loginFailure(errMsg));
      toast.error(errMsg);
    }
  };

  const onOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP code");
      return;
    }
    if (!credentials) return;

    setVerifyingOtp(true);
    try {
      const fp = await getBrowserFingerprint();
      const response = await authApi.verifyLogin({
        email: credentials.email,
        otp: otpCode,
        fingerprint: fp,
      });

      if (response.success) {
        const payload = response.data;
        dispatch(
          loginSuccess({
            user: {
              id: payload.user._id,
              name: payload.user.name,
              email: payload.user.email,
              role: payload.user.role,
            },
          })
        );
        toast.success("Successfully logged in!");
        window.location.href = redirectTo;
      } else {
        throw new Error(response.message || "Invalid OTP code");
      }
    } catch (err: any) {
      toast.error(err.message || "Verification failed. Please try again.");
    } finally {
      setVerifyingOtp(false);
    }
  };

  return (
    <div className="py-24 bg-background flex items-center justify-center min-h-[80vh]">
      <Container className="max-w-md text-left">
        <div className="p-8 border border-border bg-card rounded-3xl shadow-xs space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="font-heading font-black text-2xl text-foreground">
              {step === "credentials" ? "Sign In" : "Verify Code"}
            </h1>
            <p className="text-xs text-muted-foreground">
              {step === "credentials"
                ? "Access your courses and consulting logs."
                : `Enter the 6-digit security code sent to ${credentials?.email}.`}
            </p>
          </div>

          {step === "credentials" ? (
            <form onSubmit={handleSubmit(onCredentialsSubmit)} className="space-y-4">
              <div className="space-y-1">
                <span className="text-xxs font-bold text-muted-foreground uppercase font-semibold">Email Address</span>
                <Input type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xxs font-bold text-muted-foreground uppercase font-semibold">Password</span>
                  <Link href="/forgot-password" className="text-xxs text-accent hover:underline font-bold">
                    Forgot?
                  </Link>
                </div>
                <Input type="password" placeholder="••••••••" error={errors.password?.message} {...register("password")} />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full justify-center mt-2 cursor-pointer font-bold">
                Sign In
              </Button>
            </form>
          ) : (
            <form onSubmit={onOtpSubmit} className="space-y-4">
              <div className="space-y-1">
                <span className="text-xxs font-bold text-muted-foreground uppercase font-semibold">6-Digit Code</span>
                <Input
                  type="text"
                  maxLength={6}
                  placeholder="123456"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                />
              </div>

              <Button type="submit" disabled={verifyingOtp} className="w-full justify-center cursor-pointer font-bold">
                Verify & Login
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => setStep("credentials")}
                className="w-full justify-center cursor-pointer font-bold"
              >
                Back to Sign In
              </Button>
            </form>
          )}

          <p className="text-center text-xs text-muted-foreground font-semibold">
            Don't have an account?{" "}
            <Link href="/register" className="text-accent hover:underline font-bold">
              Register here
            </Link>
            .
          </p>
        </div>
      </Container>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="py-24 bg-background flex items-center justify-center min-h-[80vh]">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    }>
      <LoginFormContent />
    </Suspense>
  );
}

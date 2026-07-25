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

const registerSchema = zod
  .object({
    name: zod.string().min(2, "Name must be at least 2 characters"),
    email: zod.string().email("Please enter a valid email address"),
    password: zod.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: zod.string().min(6, "Confirm password must match"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterForm = zod.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      const response = await authApi.register({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      if (response.success) {
        toast.success("Registration request sent!", {
          description: "Please check your inbox for verification code.",
        });
        router.push(`/verify-otp?email=${encodeURIComponent(data.email)}`);
      } else {
        throw new Error(response.message || "Failed to register account");
      }
    } catch (err: any) {
      toast.error(err.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div className="py-24 bg-background flex items-center justify-center min-h-[80vh]">
      <Container className="max-w-md text-left">
        <div className="p-8 border border-border bg-card rounded-3xl shadow-xs space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="font-heading font-black text-2xl text-foreground">Register</h1>
            <p className="text-xs text-muted-foreground">Join our development and academy platform.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <span className="text-xxs font-bold text-muted-foreground uppercase">Full Name</span>
              <Input placeholder="John Doe" error={errors.name?.message} {...register("name")} />
            </div>

            <div className="space-y-1">
              <span className="text-xxs font-bold text-muted-foreground uppercase">Email Address</span>
              <Input type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-xxs font-bold text-muted-foreground uppercase">Password</span>
                <Input type="password" placeholder="••••••••" error={errors.password?.message} {...register("password")} />
              </div>
              <div className="space-y-1">
                <span className="text-xxs font-bold text-muted-foreground uppercase">Confirm</span>
                <Input type="password" placeholder="••••••••" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
              </div>
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full justify-center mt-2">
              Sign Up
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-accent hover:underline font-semibold">
              Sign in here
            </Link>
            .
          </p>
        </div>
      </Container>
    </div>
  );
}

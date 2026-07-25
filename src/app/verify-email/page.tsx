"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { toast } from "sonner";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const emailSchema = zod.object({
  email: zod.string().email("Please enter a valid email address"),
});

type EmailForm = zod.infer<typeof emailSchema>;

export default function VerifyEmailPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailForm>({
    resolver: zodResolver(emailSchema),
  });

  const onSubmit = async (data: EmailForm) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    toast.success("Verification link dispatched!", {
      description: `Check your inbox at ${data.email}`,
    });
    router.push("/verify-otp");
  };

  return (
    <div className="py-24 bg-background flex items-center justify-center min-h-[80vh]">
      <Container className="max-w-md text-left">
        <div className="p-8 border border-border bg-card rounded-3xl shadow-xs space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="font-heading font-black text-2xl text-foreground">Verify Email</h1>
            <p className="text-xs text-muted-foreground">Request email confirmation hooks.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <span className="text-xxs font-bold text-muted-foreground uppercase">Email Address</span>
              <Input type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full justify-center">
              Send Verification Code
            </Button>
          </form>
        </div>
      </Container>
    </div>
  );
}

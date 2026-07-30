"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { toast } from "sonner";
import { Mail, ArrowRight, Heart } from "lucide-react";
import { GithubIcon, TwitterIcon, LinkedinIcon } from "@/components/common/SocialIcons";
import Container from "../common/Container";
import Button from "../ui/Button";

const newsletterSchema = zod.object({
  email: zod.string().email("Please enter a valid email address"),
});

type NewsletterForm = zod.infer<typeof newsletterSchema>;

export default function Footer() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterForm>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = (data: NewsletterForm) => {
    toast.success("Successfully subscribed to newsletter!", {
      description: `We will send updates to ${data.email}`,
    });
    reset();
  };

  return (
    <footer className="border-t border-border bg-card/50">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Info & Newsletter */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2 group self-start">
              <span className="h-9 w-9 rounded-xl bg-accent flex items-center justify-center font-bold text-white text-lg tracking-wider transition-transform shadow-md shadow-accent/20">
                KK
              </span>
              <span className="font-heading font-black text-xl tracking-tight text-foreground">
                IT<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Accelerate your career and scale your business with professional-grade software development services and technology courses.
            </p>
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Subscribe to our Newsletter
              </h4>
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-2 max-w-sm">
                <div className="flex-1 flex flex-col gap-1">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email")}
                    className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  />
                  {errors.email && (
                    <span className="text-xs text-accent font-medium mt-0.5">{errors.email.message}</span>
                  )}
                </div>
                <Button type="submit" size="sm" className="h-10 px-4 flex items-center gap-2">
                  <span>Join</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>

          {/* Group 1: Services */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-accent transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-accent transition-colors">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-accent transition-colors">
                  Cloud Infrastructure
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-accent transition-colors">
                  AI & Data Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Group 2: Courses */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Learning</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/courses" className="text-muted-foreground hover:text-accent transition-colors">
                  Frontend Development
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-muted-foreground hover:text-accent transition-colors">
                  Backend Architecture
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-muted-foreground hover:text-accent transition-colors">
                  UI/UX Design Systems
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-muted-foreground hover:text-accent transition-colors">
                  DevOps Bootcamps
                </Link>
              </li>
            </ul>
          </div>

          {/* Group 3: Legal & Corporate */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Legal & Info</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy" className="text-muted-foreground hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-conditions" className="text-muted-foreground hover:text-accent transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cookies-policy" className="text-muted-foreground hover:text-accent transition-colors">
                  Cookies Policy
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-muted-foreground hover:text-accent transition-colors">
                  Careers / Jobs
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Social Links & Copy */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} KKIT. All rights reserved.
            </p>
            <span className="hidden sm:inline text-muted-foreground/30">•</span>
            <p className="text-xs text-muted-foreground flex items-center gap-1 font-medium">
              <span>Crafted with</span>
              <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500 animate-pulse" />
              <span>by</span>
              <span className="text-foreground font-semibold hover:text-primary transition-colors cursor-default">
                KKIT Engineering Team
              </span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
            >
              <TwitterIcon size={16} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
            >
              <LinkedinIcon size={16} />
            </a>
            <a href="mailto:info@kkit.com" className="text-muted-foreground hover:text-foreground transition-colors p-1">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

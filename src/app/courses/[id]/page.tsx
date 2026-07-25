"use client";

import React, { use } from "react";
import Link from "next/link";
import { Star, Clock, BookOpen, User, ArrowLeft, ShieldCheck, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useCourse } from "@/hooks/useApi";
import { useAppDispatch } from "@/redux/store";
import { addToCart } from "@/redux/slices/cartSlice";
import Container from "@/components/common/Container";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";
import Button from "@/components/ui/Button";

const SYLLABUS_SECTIONS = [
  { module: "Module 1", title: "Setup, Syntax & Workspace Configurations", topics: ["Environment variables setup", "Strict type declarations", "Debugging tools configurations"] },
  { module: "Module 2", title: "Core Architectural Components Design", topics: ["State synchronization logic", "Rendering boundaries orchestration", "Data pipeline abstractions"] },
  { module: "Module 3", title: "Automated Verification & DevOps Deployments", topics: ["Unit test coverage rules", "Docker compilation layers", "Cloud staging deployments"] },
];

export default function CourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const dispatch = useAppDispatch();
  const { data: course, isLoading, error, refetch } = useCourse(resolvedParams.id);

  const handleAddToCart = () => {
    if (!course) return;
    dispatch(
      addToCart({
        id: course.id,
        title: course.title,
        price: course.price,
        type: "course",
        thumbnail: course.thumbnail,
      })
    );
    toast.success(`Added ${course.title} to cart`);
  };

  if (isLoading) {
    return (
      <div className="py-24 bg-background">
        <Container className="space-y-6">
          <Skeleton className="h-8 w-40 animate-pulse" />
          <Skeleton className="h-12 w-96 animate-pulse" />
          <Skeleton className="h-48 rounded-2xl animate-pulse" />
        </Container>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="py-24 bg-background">
        <Container>
          <ErrorState
            title="Course Not Found"
            description="The requested course syllabus could not be loaded."
            onAction={refetch}
          />
        </Container>
      </div>
    );
  }

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-12 text-left">
        {/* Back Link */}
        <Link href="/courses" className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors group">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Courses</span>
        </Link>

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 border-b border-border/80 pb-8">
          <div className="space-y-6 flex-1">
            <span className="inline-block px-3 py-1 rounded-full text-xxs font-bold uppercase tracking-wider bg-accent/15 text-accent">
              {course.category}
            </span>
            <h1 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground leading-tight">
              {course.title}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
              {course.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground font-semibold">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span className="text-foreground font-bold text-sm">{course.rating.toFixed(1)} Rating</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen className="h-4 w-4" />
                <span>{course.lectures} Lectures</span>
              </div>
              <div className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                <span>By {course.instructor}</span>
              </div>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-6 border border-border bg-card rounded-2xl shrink-0 space-y-4 w-full lg:w-80 shadow-md">
            <div>
              <div className="text-xxs font-bold uppercase text-muted-foreground tracking-wide">Single Enrollment Fee</div>
              <div className="text-3xl font-black text-foreground mt-1">${course.price}</div>
            </div>
            <Button className="w-full" onClick={handleAddToCart}>
              Enroll Now
            </Button>
            <div className="flex items-center gap-2 text-xxs font-semibold text-muted-foreground justify-center">
              <ShieldCheck className="h-4 w-4 text-accent" />
              <span>100% Satisfaction Guarantee</span>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Syllabus */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-heading font-bold text-xl text-foreground border-b border-border/60 pb-2">Course Syllabus</h2>
            <div className="space-y-4">
              {SYLLABUS_SECTIONS.map((sec) => (
                <div key={sec.module} className="p-5 border border-border bg-card rounded-2xl text-left space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xxs font-bold uppercase text-accent bg-accent/5 px-2 py-0.5 rounded">
                      {sec.module}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground">{sec.title}</h4>
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    {sec.topics.map((t) => (
                      <li key={t} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-accent/60 shrink-0" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right sidebar details */}
          <div className="space-y-6">
            <h2 className="font-heading font-bold text-xl text-foreground border-b border-border/60 pb-2">Academic Requirements</h2>
            <div className="bg-muted/20 border border-border p-6 rounded-2xl space-y-4 text-xs leading-relaxed text-muted-foreground">
              <p>• Basic command of programming logical structures (variables, loops, conditions).</p>
              <p>• Operating systems node workspace configured (Git, NodeJS, CLI tools).</p>
              <p>• Dedication of 4-6 hours weekly for reading documentation and implementing lab exercises.</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCourses } from "@/hooks/useApi";
import Container from "../common/Container";
import CourseCard from "../cards/CourseCard";
import Button from "../ui/Button";
import Skeleton from "../ui/Skeleton";
import ErrorState from "../common/ErrorState";

export default function FeaturedCourses() {
  const { data: courses, isLoading, error, refetch } = useCourses();

  return (
    <section className="py-20 bg-muted/10 relative" id="courses">
      <Container className="flex flex-col gap-12">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/60 pb-8">
          <div className="space-y-3 max-w-xl text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Syllabus & Academy</span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
              Production-ready curricula, written by developers.
            </h2>
          </div>
          <Link href="/courses">
            <Button variant="outline" className="gap-2">
              <span>All Courses</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Courses Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-96 rounded-xl" />
            <Skeleton className="h-96 rounded-xl" />
            <Skeleton className="h-96 rounded-xl" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses?.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

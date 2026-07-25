"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useCourses } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import CourseCard from "@/components/cards/CourseCard";
import Search from "@/components/ui/Search";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";

const CATEGORIES = ["All", "Frontend Development", "Backend Architecture", "DevOps Bootcamps", "UI/UX Design Systems"];

function CoursesContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const { data: courses, isLoading, error, refetch } = useCourses();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const filteredCourses = courses?.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-10">
      {/* Filters Box */}
      <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between border-y border-border/60 py-6">
        <Search value={search} onChange={setSearch} placeholder="Search courses..." />

        {/* Category Chips */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer select-none border ${
                selectedCategory === cat
                  ? "bg-accent border-accent text-white"
                  : "bg-muted/40 border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-96 rounded-xl" />
          <Skeleton className="h-96 rounded-xl" />
          <Skeleton className="h-96 rounded-xl" />
        </div>
      ) : error ? (
        <ErrorState onAction={refetch} />
      ) : filteredCourses && filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center text-sm text-muted-foreground border border-dashed border-border rounded-2xl">
          No courses found matching your criteria.
        </div>
      )}
    </div>
  );
}

export default function CoursesPage() {
  return (
    <div className="py-24 bg-background">
      <Container className="space-y-10 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">KKIT Academy</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground">
            Explore advanced technology bootcamps.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Gain production-ready systems engineering capabilities. Learn software architectures, continuous workflows, design variables, and memory safety rules.
          </p>
        </div>

        <Suspense fallback={
          <div className="space-y-6">
            <div className="h-10 w-full bg-muted/20 animate-pulse rounded-lg" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Skeleton className="h-96 rounded-xl" />
              <Skeleton className="h-96 rounded-xl" />
            </div>
          </div>
        }>
          <CoursesContent />
        </Suspense>
      </Container>
    </div>
  );
}

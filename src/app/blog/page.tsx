"use client";

import React, { useState } from "react";
import { useBlogs } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import BlogCard from "@/components/cards/BlogCard";
import Search from "@/components/ui/Search";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";

const CATEGORIES = ["All", "Technical Guide", "Design System", "Enterprise Architecture"];

export default function BlogPage() {
  const { data: posts, isLoading, error, refetch } = useBlogs();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = posts?.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-10 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Tech Insights</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground">
            Syllabus blueprints & architectural reports.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Read comprehensive reports from our senior leads on Next.js architectures, compilation variables, GitOps configurations, and design systems guidelines.
          </p>
        </div>

        {/* Filter controls */}
        <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between border-y border-border/60 py-6">
          <Search value={search} onChange={setSearch} placeholder="Search articles..." />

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
            <Skeleton className="h-96 rounded-xl animate-pulse" />
            <Skeleton className="h-96 rounded-xl animate-pulse" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : filteredPosts && filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-sm text-muted-foreground border border-dashed border-border rounded-2xl">
            No articles found matching your criteria.
          </div>
        )}
      </Container>
    </div>
  );
}

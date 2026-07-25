"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useBlogs } from "@/hooks/useApi";
import Container from "../common/Container";
import BlogCard from "../cards/BlogCard";
import Button from "../ui/Button";
import Skeleton from "../ui/Skeleton";
import ErrorState from "../common/ErrorState";

export default function LatestBlogs() {
  const { data: posts, isLoading, error, refetch } = useBlogs();

  return (
    <section className="py-20 bg-background relative" id="blog">
      <Container className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/60 pb-8">
          <div className="space-y-3 max-w-xl text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Tech Insights</span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
              Deep dives on architecture and development.
            </h2>
          </div>
          <Link href="/blog">
            <Button variant="outline" className="gap-2">
              <span>View All Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Blogs Grid */}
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
            {posts?.slice(0, 3).map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

"use client";

import React, { use } from "react";
import Link from "next/link";
import { Calendar, User, ArrowLeft, Clock } from "lucide-react";
import { useBlog } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";

export default function BlogDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { data: post, isLoading, error, refetch } = useBlog(resolvedParams.id);

  if (isLoading) {
    return (
      <div className="py-24 bg-background">
        <Container className="space-y-6">
          <Skeleton className="h-8 w-40 animate-pulse" />
          <Skeleton className="h-12 w-96 animate-pulse" />
          <Skeleton className="h-48 rounded-xl animate-pulse" />
        </Container>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="py-24 bg-background">
        <Container>
          <ErrorState
            title="Article Not Found"
            description="The requested blog post could not be loaded."
            onAction={refetch}
          />
        </Container>
      </div>
    );
  }

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-8 text-left max-w-3xl">
        {/* Back Link */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors group">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Articles</span>
        </Link>

        {/* Categories Chip */}
        <span className="inline-block px-3 py-1 rounded-full text-xxs font-bold uppercase tracking-wider bg-accent/15 text-accent">
          {post.category}
        </span>

        {/* Title */}
        <h1 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground leading-tight">
          {post.title}
        </h1>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground font-semibold border-y border-border/80 py-4">
          <div className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            <span className="text-foreground font-bold">{post.author}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Content Body */}
        <article className="prose dark:prose-invert max-w-none text-sm leading-relaxed text-muted-foreground space-y-6">
          <p className="text-base text-foreground font-medium leading-relaxed">
            {post.description}
          </p>
          <p>{post.content}</p>
          <p>
            Implementing these setups requires structured state abstractions and robust compilation configurations. By dividing page structures and caching queries, client applications can achieve rapid Core Web Vitals profiling, providing premium search rankings and robust interfaces.
          </p>
        </article>
      </Container>
    </div>
  );
}

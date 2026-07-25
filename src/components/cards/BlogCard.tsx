"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import GlowingCard from "@/components/animations/GlowingCard";
import { BlogPost } from "@/services/mockData";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <GlowingCard>
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.thumbnail}
          alt={post.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-xxs font-bold uppercase tracking-wider bg-background text-foreground border border-border">
            {post.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-4">
        <div className="flex items-center gap-4 text-xs text-muted-foreground font-semibold">
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>{post.date}</span>
          </div>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        <div className="space-y-2">
          <Link href={`/blog/${post.id}`}>
            <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors line-clamp-2">
              {post.title}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {post.description}
          </p>
        </div>

        <div className="border-t border-border/60 pt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <User className="h-3.5 w-3.5" />
            <span>{post.author}</span>
          </div>
          <Link
            href={`/blog/${post.id}`}
            className="inline-flex items-center text-xs font-bold text-accent group-hover:underline underline-offset-4 gap-1 cursor-pointer"
          >
            <span>Read More</span>
            <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </GlowingCard>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { Star, Clock, BookOpen, Plus } from "lucide-react";
import GlowingCard from "@/components/animations/GlowingCard";
import { toast } from "sonner";
import { useAppDispatch } from "@/redux/store";
import { addToCart } from "@/redux/slices/cartSlice";
import { Course } from "@/services/mockData";
import Button from "../ui/Button";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const dispatch = useAppDispatch();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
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

  return (
    <GlowingCard>
      {/* Thumbnail */}
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-xxs font-bold uppercase tracking-wider bg-accent text-white">
            {course.category}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground font-semibold">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{course.lectures} lectures</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <Link href={`/courses/${course.id}`} className="block">
            <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors truncate">
              {course.title}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {course.description}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5 text-amber-500">
            <Star className="h-4 w-4 fill-amber-500" />
            <span className="text-sm font-bold">{course.rating.toFixed(1)}</span>
          </div>
          <span className="text-xs text-muted-foreground">(by {course.instructor})</span>
        </div>

        {/* Footer actions */}
        <div className="border-t border-border/60 pt-4 flex items-center justify-between">
          <span className="text-lg font-black text-foreground">${course.price}</span>
          <Button size="sm" variant="glow" onClick={handleAddToCart} className="gap-1 px-3">
            <Plus className="h-4 w-4" />
            <span>Add to Cart</span>
          </Button>
        </div>
      </div>
    </GlowingCard>
  );
}

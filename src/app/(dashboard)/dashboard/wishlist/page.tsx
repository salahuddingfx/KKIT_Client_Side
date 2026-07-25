"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Heart, Star, Clock, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";
import { FadeIn } from "@/components/animations/FadeIn";
import { formatCurrency } from "@/lib/utils";
import { coursesApi, authApi, Course } from "@/services/api";

export default function WishlistPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const profileRes = await authApi.getMe();
        const profile = profileRes.data;
        if (!profile?.wishlist?.length) { setCourses([]); setLoading(false); return; }
        const results = await Promise.all(
          profile.wishlist.map((id: string) => coursesApi.getById(id).then((r) => r.data).catch(() => null))
        );
        setCourses(results.filter(Boolean) as Course[]);
      } catch { setCourses([]); } finally { setLoading(false); }
    };
    fetchWishlist();
  }, []);

  return (
    <div className="space-y-6 text-left">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Wishlist</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          {courses.length} course{courses.length !== 1 ? "s" : ""} saved for later
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row gap-5">
                  <Skeleton className="w-full sm:w-48 h-32 rounded-xl shrink-0" />
                  <div className="space-y-3 flex-1 pt-1">
                    <Skeleton className="h-5 w-2/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-3 w-1/3 pt-1" />
                    <Skeleton className="h-6 w-20 pt-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : courses.length === 0 ? (
        <FadeIn>
          <Card>
            <CardContent className="p-12 text-center text-muted-foreground">
              <Heart className="h-16 w-16 mx-auto mb-4 opacity-40 text-accent" />
              <h2 className="text-lg font-semibold text-foreground mb-2">Your Wishlist is Empty</h2>
              <p className="text-xs max-w-md mx-auto mb-6">Browse our courses and save the ones you are interested in for later.</p>
              <Link href="/courses" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-accent text-white text-xs font-bold hover:bg-accent/90 transition-colors">
                Browse Courses
              </Link>
            </CardContent>
          </Card>
        </FadeIn>
      ) : (
        <div className="space-y-4">
          {courses.map((course, i) => (
            <FadeIn key={course._id} delay={i * 0.1}>
              <Card className="hover:shadow-md transition-all">
                <CardContent className="p-5">
                  <div className="flex flex-col sm:flex-row gap-5">
                    <Link href={`/courses/${course._id}`} className="relative w-full sm:w-48 h-32 rounded-xl bg-muted overflow-hidden flex-shrink-0">
                      {course.thumbnail?.url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={course.thumbnail.url} alt={course.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-accent/10">
                          <span className="text-xs font-medium text-accent">No Image</span>
                        </div>
                      )}
                    </Link>
                    <div className="flex-1 min-w-0 text-left">
                      <Link href={`/courses/${course._id}`}>
                        <h3 className="font-semibold text-foreground hover:text-accent transition-colors text-sm sm:text-base leading-snug">{course.title}</h3>
                      </Link>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{course.shortDescription || course.description}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-3 font-semibold text-xxs text-muted-foreground uppercase">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                          {course.rating?.average?.toFixed(1) || "4.5"} ({course.rating?.count || 0})
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {course.totalDuration ? `${Math.floor(course.totalDuration / 60)}h ${course.totalDuration % 60}m` : "Self-paced"}</span>
                        <span>•</span>
                        <span>{course.totalLessons || 12} lessons</span>
                      </div>
                      <div className="flex items-center gap-3 mt-4">
                        <span className="text-lg font-bold text-foreground">{formatCurrency(course.discountPrice || course.price)}</span>
                        {course.discountPrice && <span className="text-xs text-muted-foreground line-through">{formatCurrency(course.price)}</span>}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      )}
    </div>
  );
}

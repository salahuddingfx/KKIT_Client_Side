"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { learningPathsApi, LearningPath } from "@/services/api";
import Container from "@/components/common/Container";
import { Card, CardContent } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { Route, Clock, BookOpen, ArrowRight, Loader2, Filter } from "lucide-react";

const DIFFICULTY_FILTERS = ["All", "Beginner", "Intermediate", "Advanced"] as const;

const difficultyVariant = (d: string) => {
  switch (d.toLowerCase()) {
    case "beginner": return "accent";
    case "intermediate": return "default";
    default: return "outline";
  }
};

export default function LearningPathsPage() {
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");

  useEffect(() => {
    const fetchPaths = async () => {
      try {
        const res = await learningPathsApi.getAll();
        setPaths(res.data || []);
      } catch {
        setPaths([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPaths();
  }, []);

  const filtered = paths.filter(
    (p) =>
      selectedDifficulty === "All" ||
      p.difficulty.toLowerCase() === selectedDifficulty.toLowerCase()
  );

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-16 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8 mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Career Roadmaps</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground leading-tight">
            Curated Learning Paths.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Follow structured step-by-step tracks curated by engineers to take you from fundamental concepts to full industry mastery.
          </p>
          <div className="flex justify-center mt-4 text-xs text-muted-foreground font-semibold gap-2">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-foreground">Learning Paths</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <div className="flex items-center gap-1 text-xs font-bold uppercase text-muted-foreground mr-2">
            <Filter className="h-4 w-4" />
            <span>Filter By:</span>
          </div>
          {DIFFICULTY_FILTERS.map((level) => (
            <Button
              key={level}
              variant={selectedDifficulty === level ? "primary" : "outline"}
              onClick={() => setSelectedDifficulty(level)}
              className="cursor-pointer text-xs font-bold"
            >
              {level}
            </Button>
          ))}
        </div>

        {/* Paths Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-border rounded-3xl max-w-md mx-auto">
            <Route className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-40" />
            <h3 className="text-base font-bold text-foreground">No learning paths found</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Try adjusting your filter or check back later.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((path, index) => (
              <FadeIn key={path._id} delay={index * 0.1}>
                <Card className="h-full hover:border-accent/30 transition-all flex flex-col justify-between overflow-hidden">
                  <div className="relative h-48 bg-gradient-to-br from-accent/20 to-accent/5 overflow-hidden">
                    {path.image?.url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={path.image.url}
                        alt={path.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Route className="h-12 w-12 text-accent/40" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6 flex flex-col justify-between flex-1 gap-5">
                    <div>
                      <div className="flex items-center justify-between mb-3 font-bold text-xxs uppercase">
                        <Badge variant={difficultyVariant(path.difficulty) as any}>
                          {path.difficulty}
                        </Badge>
                        {path.estimatedDuration && (
                          <span className="flex items-center text-muted-foreground">
                            <Clock className="h-3.5 w-3.5 mr-1" />
                            {path.estimatedDuration}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2 leading-snug">
                        {path.title}
                      </h3>
                      <p className="text-muted-foreground text-xs font-semibold leading-relaxed line-clamp-2">
                        {path.shortDescription || path.description?.substring(0, 120)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border/60">
                      <span className="flex items-center text-xs text-muted-foreground font-semibold">
                        <BookOpen className="h-4 w-4 mr-1 text-accent" />
                        {path.courses.length} course{path.courses.length !== 1 && "s"}
                      </span>
                      <Button variant="outline" size="sm" className="h-8 text-xxs font-bold uppercase tracking-wider gap-1 cursor-pointer">
                        View Path
                        <ArrowRight className="h-3.5 w-3.5 text-accent" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

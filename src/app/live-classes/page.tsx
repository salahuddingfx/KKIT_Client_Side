"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Container from "@/components/common/Container";
import { Card, CardContent } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { Calendar, Clock, Users, Video, ExternalLink, Loader2 } from "lucide-react";
import { liveClassesApi, LiveClass } from "@/services/api";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-BD", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const formatTime = (date: string) =>
  new Date(date).toLocaleTimeString("en-BD", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

export default function LiveClassesPage() {
  const [classes, setClasses] = useState<LiveClass[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await liveClassesApi.getUpcoming();
        setClasses(res.data || []);
      } catch {
        setClasses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, []);

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-16 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8 mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Live Learning</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground leading-tight">
            Upcoming Live Interactive Classes.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Join interactive coding labs and sys-admin lectures in real-time. Code live and clear up questions directly with instructor leads.
          </p>
          <div className="flex justify-center mt-4 text-xs text-muted-foreground font-semibold gap-2">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-foreground">Live Classes</span>
          </div>
        </div>

        {/* Classes grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
          </div>
        ) : classes.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-border rounded-3xl max-w-md mx-auto">
            <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-40" />
            <h3 className="text-base font-bold text-foreground mb-2">No Upcoming Classes</h3>
            <p className="text-xs text-muted-foreground">
              There are no live classes scheduled at the moment. Check back soon for new sessions.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((cls, index) => {
              const isLive = cls.status === "live";
              const isJoinable = cls.status === "live" || cls.status === "scheduled";

              return (
                <FadeIn key={cls._id} delay={index * 0.1}>
                  <Card className="h-full hover:border-accent/30 transition-all">
                    <CardContent className="p-6 flex flex-col justify-between h-full gap-5">
                      <div>
                        <div className="flex items-center justify-between mb-4 font-bold text-xxs uppercase">
                          <Badge
                            variant={isLive ? "accent" : "secondary"}
                            className={isLive ? "relative" : ""}
                          >
                            {isLive && (
                              <span className="relative flex h-2 w-2 mr-1.5 shrink-0">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                              </span>
                            )}
                            {cls.status}
                          </Badge>
                          <span className="text-muted-foreground">
                            {cls.duration} min
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-foreground leading-snug mb-1">
                          {cls.title}
                        </h3>

                        {typeof cls.course === "object" && (
                          <p className="text-xs font-semibold text-accent mb-4">
                            {cls.course.title}
                          </p>
                        )}

                        <div className="flex items-center gap-2.5 mb-5">
                          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center overflow-hidden shrink-0">
                            {cls.instructor?.avatar?.url ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={cls.instructor.avatar.url}
                                alt={cls.instructor.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <span className="text-xs font-bold text-muted-foreground">
                                {cls.instructor?.name?.charAt(0) || "I"}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground font-semibold">
                            {cls.instructor?.name || "KKIT Lead"}
                          </span>
                        </div>

                        <div className="space-y-2 text-xs font-semibold text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 shrink-0" />
                            <span>{formatDate(cls.scheduledAt)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 shrink-0" />
                            <span>{formatTime(cls.scheduledAt)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 shrink-0" />
                            <span>
                              {cls.attendees?.length || 0}
                              {cls.maxAttendees ? ` / ${cls.maxAttendees}` : ""} attendees
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border/60">
                        {isJoinable && cls.meetingUrl ? (
                          <Button
                            className="w-full justify-center gap-1.5 cursor-pointer"
                            onClick={() => window.open(cls.meetingUrl, "_blank")}
                          >
                            <Video className="h-4 w-4" />
                            Join Class
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Button>
                        ) : (
                          <Button variant="outline" className="w-full justify-center" disabled>
                            <Calendar className="h-4 w-4 mr-1.5" />
                            {cls.status === "completed" ? "Completed" : "Not Available"}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>
              );
            })}
          </div>
        )}
      </Container>
    </div>
  );
}

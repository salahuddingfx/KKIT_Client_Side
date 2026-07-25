"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useEffect, useMemo, useRef, useCallback, use } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Film,
  FileText,
  Code2,
  Paperclip,
  Play,
  CheckCircle2,
  X,
  Loader2,
  Check,
  Circle,
  List,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";
import { coursesApi, enrollmentsApi, Course } from "@/services/api";
import { VideoPlayer, VideoPlayerHandle } from "@/components/common/VideoPlayer";
import { VideoNotes } from "@/components/common/VideoNotes";
import { toast } from "sonner";

export default function DashboardCourseViewerPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const id = resolvedParams.id;

  const [course, setCourse] = useState<Course | null>(null);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [completingLesson, setCompletingLesson] = useState<string | null>(null);

  const [expandedModules, setExpandedModules] = useState<Set<number>>(new Set([0]));
  const [selectedLesson, setSelectedLesson] = useState<{ moduleIndex: number; lessonIndex: number } | null>(null);
  const [lessonTab, setLessonTab] = useState<"video" | "notes" | "code" | "attachments">("video");
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const lessonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const videoRef = useRef<VideoPlayerHandle>(null);
  const [videoCurrentTime, setVideoCurrentTime] = useState<number | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [courseRes, enrollRes] = await Promise.all([
          coursesApi.getById(id),
          enrollmentsApi.getAll(),
        ]);
        if (courseRes.success) setCourse(courseRes.data || null);
        if (enrollRes.success) {
          const enrollments = enrollRes.data as any[];
          const found = enrollments.find((e: any) => (e.course?._id || e.course?.id || e.course) === id);
          if (found) setEnrollment(found);
        }
      } catch {
        setCourse(null);
      } finally {
        setLoading(false);
      }
    };
    if (id) load();
  }, [id]);

  // Build completed lessons set from user data
  useEffect(() => {
    if (!course?.modules || !enrollment) return;
    import("@/services/api").then(({ authApi }) => {
      authApi.getMe().then((res) => {
        if (res.success) {
          const u = res.data as any;
          const completed = new Set<string>();
          (u.completedLessons || []).forEach((cl: any) => {
            const courseId = typeof cl.course === "string" ? cl.course : cl.course?._id;
            if (courseId === id) {
              const lessonId = typeof cl.lesson === "string" ? cl.lesson : cl.lesson?._id;
              completed.add(lessonId);
            }
          });
          setCompletedLessons(completed);
        }
      }).catch(() => {});
    });
  }, [course, enrollment, id]);

  const { totalLessons } = useMemo(() => {
    if (!course?.modules) return { flatLessons: [], totalLessons: 0 };
    let total = 0;
    course.modules.forEach((mod) => { total += mod.lessons?.length || 0; });
    return { flatLessons: [], totalLessons: total };
  }, [course]);

  const filteredModules = useMemo(() => {
    if (!course?.modules || !searchQuery.trim()) return course?.modules.map((m, i) => ({ ...m, _index: i })) || [];
    const q = searchQuery.toLowerCase();
    return course.modules
      .map((mod, mi) => {
        const matched = (mod.lessons || []).filter(
          (l) => l.title.toLowerCase().includes(q) || l.description?.toLowerCase().includes(q)
        );
        if (mod.title.toLowerCase().includes(q) || matched.length > 0) {
          return { ...mod, _index: mi, lessons: matched.length > 0 ? matched : mod.lessons };
        }
        return null;
      })
      .filter(Boolean) as (Course["modules"][0] & { _index: number })[];
  }, [course, searchQuery]);

  const toggleModule = useCallback((mi: number) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(mi)) next.delete(mi);
      else next.add(mi);
      return next;
    });
  }, []);

  const handleLessonClick = useCallback((mi: number, li: number) => {
    setSelectedLesson({ moduleIndex: mi, lessonIndex: li });
    setLessonTab("video");
    setExpandedModules((prev) => new Set(prev).add(mi));
    setShowMobileMenu(false);
    setTimeout(() => {
      const key = `${mi}-${li}`;
      lessonRefs.current.get(key)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
  }, []);

  useEffect(() => {
    if (course?.modules && !selectedLesson) {
      for (let mi = 0; mi < course.modules.length; mi++) {
        if (course.modules[mi].lessons?.length) {
          handleLessonClick(mi, 0);
          break;
        }
      }
    }
  }, [course, selectedLesson, handleLessonClick]);

  const currentLesson = selectedLesson && course?.modules
    ? course.modules[selectedLesson.moduleIndex]?.lessons?.[selectedLesson.lessonIndex]
    : null;

  const currentLessonId = useMemo(() => {
    if (!currentLesson || !course?.modules || !selectedLesson) return null;
    let idx = 0;
    for (let mi = 0; mi <= selectedLesson.moduleIndex; mi++) {
      const lessons = course.modules[mi].lessons || [];
      if (mi === selectedLesson.moduleIndex) {
        idx += selectedLesson.lessonIndex;
        break;
      }
      idx += lessons.length;
    }
    return `lesson-${idx}`;
  }, [currentLesson, course, selectedLesson]);

  const handleToggleComplete = async () => {
    if (!enrollment?._id || !currentLessonId || !currentLesson) return;
    setCompletingLesson(currentLessonId);
    try {
      const res = await enrollmentsApi.toggleLessonComplete(enrollment._id, currentLessonId);
      if (res.success && res.data) {
        setCompletedLessons((prev) => {
          const next = new Set(prev);
          if (res.data.completed) next.add(currentLessonId);
          else next.delete(currentLessonId);
          return next;
        });
        setEnrollment((prev: any) => prev ? {
          ...prev,
          progress: {
            ...prev.progress,
            completedLessons: res.data.completedCount,
            percentage: res.data.percentage,
          }
        } : prev);
        toast.success(res.data.completed ? "Lesson completed!" : "Lesson marked incomplete");
      }
    } catch {
      toast.error("Failed to update lesson status");
    } finally {
      setCompletingLesson(null);
    }
  };

  const isCurrentCompleted = currentLessonId ? completedLessons.has(currentLessonId) : false;
  const progressPct = enrollment?.progress?.percentage || 0;

  // Prev/Next helpers
  const goToPrev = () => {
    if (!selectedLesson || !course?.modules) return;
    let { moduleIndex: mi, lessonIndex: li } = selectedLesson;
    if (li > 0) li--;
    else if (mi > 0) { mi--; li = (course.modules[mi].lessons?.length || 1) - 1; }
    handleLessonClick(mi, li);
  };

  const goToNext = () => {
    if (!selectedLesson || !course?.modules) return;
    let { moduleIndex: mi, lessonIndex: li } = selectedLesson;
    const currentModLessons = course.modules[mi].lessons?.length || 0;
    if (li < currentModLessons - 1) li++;
    else if (mi < course.modules.length - 1) { mi++; li = 0; }
    handleLessonClick(mi, li);
  };

  const isPrevDisabled = selectedLesson?.moduleIndex === 0 && selectedLesson?.lessonIndex === 0;
  const isNextDisabled = selectedLesson?.moduleIndex === (course?.modules?.length || 0) - 1
    && selectedLesson?.lessonIndex >= ((course?.modules?.[selectedLesson.moduleIndex]?.lessons?.length || 1) - 1);

  if (loading) {
    return (
      <div className="space-y-6 text-left">
        {/* Header bar skeleton */}
        <div className="flex items-center justify-between border-b border-border/60 pb-4">
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4.5 w-24" />
            <Skeleton className="h-7 w-1/2" />
          </div>
          <div className="flex gap-2 shrink-0">
            <Skeleton className="h-9 w-20 rounded-lg" />
            <Skeleton className="h-9 w-20 rounded-lg" />
          </div>
        </div>

        {/* Workspace layout skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main video area */}
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="aspect-video w-full rounded-2xl" />
            <div className="space-y-3">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>
          {/* Sidebar module list */}
          <div className="space-y-3">
            <Skeleton className="h-10 w-full rounded-lg" />
            <div className="space-y-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex gap-3 p-3 border border-border/40 rounded-xl">
                  <Skeleton className="h-8 w-8 rounded-lg shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <p className="text-lg font-medium mb-4">Course not found</p>
        <Link href="/dashboard/courses" className="inline-flex items-center gap-2 text-xs font-bold text-accent hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to My Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-left">
      {/* Top bar */}
      <div className="flex items-center gap-3 flex-wrap">
        <Link href="/dashboard/courses" className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> My Courses
        </Link>
        <div className="h-4 w-px bg-border" />
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-bold text-foreground truncate">{course.title}</h1>
          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5 font-semibold">
            <span>{course.modules?.length || 0} modules</span>
            <span>&bull;</span>
            <span>{totalLessons} lessons</span>
            {progressPct > 0 && (
              <>
                <span>&bull;</span>
                <span className="text-accent font-bold">{progressPct}% complete</span>
              </>
            )}
          </div>
        </div>
        <Button
          variant="outline"
          className="lg:hidden relative h-9 w-9 p-0 flex items-center justify-center cursor-pointer"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          aria-label={showMobileMenu ? "Close lessons" : "Open lessons"}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" className="transition-all duration-300 ease-in-out"
              style={{ transform: showMobileMenu ? "translateY(6px) rotate(45deg)" : "translateY(0) rotate(0deg)", transformOrigin: "center" }} />
            <line x1="7" y1="12" x2="17" y2="12" className="transition-all duration-300 ease-in-out"
              style={{ opacity: showMobileMenu ? 0 : 1, transform: showMobileMenu ? "scaleX(0)" : "scaleX(1)", transformOrigin: "center" }} />
            <line x1="3" y1="18" x2="21" y2="18" className="transition-all duration-300 ease-in-out"
              style={{ transform: showMobileMenu ? "translateY(-6px) rotate(-45deg)" : "translateY(0) rotate(0deg)", transformOrigin: "center" }} />
          </svg>
        </Button>
      </div>

      {/* Progress bar */}
      {progressPct > 0 && (
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${progressPct}%` }} />
        </div>
      )}

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* LEFT — Video + Tabs + Prev/Next */}
        <div className="lg:col-span-8 order-2 lg:order-1">
          {currentLesson ? (
            <div className="border rounded-xl overflow-hidden border-border bg-card">
              {/* Video player */}
              <div className="aspect-video sm:aspect-[16/9] bg-black max-h-[50vh] sm:max-h-[60vh]">
                {currentLesson.videoUrl ? (
                  <VideoPlayer
                    ref={videoRef}
                    url={currentLesson.videoUrl}
                    title={currentLesson.title}
                    onTimeUpdate={(t) => setVideoCurrentTime(t)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground">
                    <Film className="h-10 w-10 sm:h-12 sm:w-12 mb-2 sm:mb-3 opacity-40" />
                    <p className="text-xs sm:text-sm">No video available for this lesson</p>
                  </div>
                )}
              </div>

              {/* Tabs row */}
              <div className="flex items-center gap-0 border-t border-border overflow-x-auto">
                {[
                  { key: "video" as const, icon: Film, label: "Video" },
                  { key: "notes" as const, icon: FileText, label: "Notes" },
                  { key: "code" as const, icon: Code2, label: "Code" },
                  { key: "attachments" as const, icon: Paperclip, label: "Files" },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setLessonTab(t.key)}
                    className={cn(
                      "flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap flex-1 justify-center cursor-pointer",
                      lessonTab === t.key
                        ? "border-accent text-accent"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <t.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {t.label}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className="p-3 sm:p-5 max-h-[35vh] sm:max-h-[45vh] overflow-y-auto border-t border-border/60">
                {lessonTab === "video" && (
                  <div className="space-y-2">
                    <h2 className="text-base font-bold text-foreground">{currentLesson.title}</h2>
                    {currentLesson.description && (
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {currentLesson.description}
                      </p>
                    )}
                  </div>
                )}

                {lessonTab === "notes" && (
                  <div className="space-y-4">
                    {/* Instructor notes */}
                    {currentLesson.notes && (
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Instructor Notes</p>
                        <div className="text-xs text-muted-foreground whitespace-pre-wrap leading-relaxed">
                          {currentLesson.notes}
                        </div>
                      </div>
                    )}

                    {/* Divider */}
                    {currentLesson.notes && <div className="border-t border-border/60" />}

                    {/* Student notes */}
                    {currentLessonId && (
                      <VideoNotes
                        courseId={id}
                        lessonId={currentLessonId}
                        currentTime={videoCurrentTime}
                        onSeek={(seconds) => videoRef.current?.seek(seconds)}
                      />
                    )}
                  </div>
                )}

                {lessonTab === "code" && (
                  currentLesson.codeExamples && currentLesson.codeExamples.length > 0 ? (
                    <div className="space-y-4">
                      {currentLesson.codeExamples.map((ex, ci) => (
                        <div key={ci} className="border rounded-xl overflow-hidden border-border bg-card">
                          <div className="flex items-center justify-between px-4 py-2 bg-muted/30 border-b border-border">
                            <span className="text-xs font-bold text-foreground">{ex.title || `Example ${ci + 1}`}</span>
                            <Badge className="text-xxs uppercase font-bold">{ex.language}</Badge>
                          </div>
                          {ex.description && <p className="px-4 py-2 text-xxs font-semibold text-muted-foreground border-b border-border">{ex.description}</p>}
                          <pre className="p-4 overflow-x-auto text-xs font-mono bg-muted/10 leading-relaxed text-foreground"><code>{ex.code}</code></pre>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                      <Code2 className="h-10 w-10 mb-2 opacity-40" />
                      <p className="text-xs">No code examples for this lesson</p>
                    </div>
                  )
                )}

                {lessonTab === "attachments" && (
                  currentLesson.attachments && currentLesson.attachments.length > 0 ? (
                    <div className="space-y-3">
                      {currentLesson.attachments.map((att, ai) => (
                        <a key={ai} href={att.url} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-muted/30 transition-colors group">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                            <Paperclip className="h-5 w-5 text-accent" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-foreground group-hover:text-accent transition-colors truncate">{att.title || "Attachment"}</div>
                            <div className="text-[10px] text-muted-foreground font-semibold uppercase">{att.type}</div>
                          </div>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                      <Paperclip className="h-10 w-10 mb-2 opacity-40" />
                      <p className="text-xs">No attachments for this lesson</p>
                    </div>
                  )
                )}
              </div>

              {/* Prev / Next + Complete toggle */}
              <div className="flex items-center justify-between px-5 py-3 border-t border-border bg-muted/20">
                <Button variant="outline" size="sm" disabled={isPrevDisabled} onClick={goToPrev}>
                  <ArrowLeft className="h-4 w-4 mr-1" /> Previous
                </Button>

                <Button
                  size="sm"
                  disabled={!!completingLesson}
                  onClick={handleToggleComplete}
                  className={cn(
                    "gap-1.5",
                    isCurrentCompleted ? "bg-green-600 hover:bg-green-700 text-white" : "bg-accent hover:bg-accent/90"
                  )}
                >
                  {completingLesson === currentLessonId ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : isCurrentCompleted ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Circle className="h-4 w-4" />
                  )}
                  {isCurrentCompleted ? "Completed" : "Mark Complete"}
                </Button>

                <Button variant="outline" size="sm" disabled={isNextDisabled} onClick={goToNext}>
                  Next <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="border rounded-xl border-border bg-card flex flex-col items-center justify-center py-12 sm:py-20 text-muted-foreground">
              <CheckCircle2 className="h-12 w-12 sm:h-16 sm:w-16 mb-3 sm:mb-4 opacity-30" />
              <p className="text-base sm:text-lg font-semibold mb-1">Select a lesson to start learning</p>
              <p className="text-xs">Click any lesson from the sidebar menu.</p>
            </div>
          )}
        </div>

        {/* RIGHT — Module/Lesson sidebar */}
        <div className="lg:col-span-4 order-1 lg:order-2">
          {showMobileMenu && (
            <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setShowMobileMenu(false)} />
          )}
          <div className={cn(
            "border rounded-xl border-border bg-card overflow-hidden",
            showMobileMenu ? "fixed inset-y-0 right-0 z-50 w-80 shadow-2xl lg:relative lg:w-auto lg:inset-auto lg:z-auto lg:shadow-none" : "hidden lg:block"
          )}>
            {showMobileMenu && (
              <div className="flex items-center justify-between p-3 border-b border-border lg:hidden">
                <span className="font-bold text-xs text-foreground uppercase tracking-wider">Course Lessons</span>
                <button onClick={() => setShowMobileMenu(false)} className="p-1.5 rounded-lg hover:bg-muted transition-colors cursor-pointer" aria-label="Close lessons">
                  <X className="h-5 w-5" />
                </button>
              </div>
            )}

            <div className="flex flex-col h-full overflow-hidden">
              {/* Search */}
              <div className="p-3 border-b border-border sticky top-0 bg-card z-10">
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"><List className="h-4 w-4" /></span>
                  <input
                    type="text"
                    placeholder="Search lessons..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-9 pl-9 pr-8 rounded-lg border bg-background text-sm placeholder:text-muted-foreground focus:ring-1 focus:ring-accent outline-none"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer">
                      <X className="h-3.5 w-3.5 text-muted-foreground" />
                    </button>
                  )}
                </div>
              </div>

              {/* Module list */}
              <div className="overflow-y-auto flex-1 text-left" style={{ maxHeight: showMobileMenu ? "calc(100vh - 64px)" : "calc(100vh - 220px)" }}>
                {filteredModules.length === 0 && (
                  <p className="p-4 text-xs text-muted-foreground text-center font-semibold">No lessons found</p>
                )}
                {filteredModules.map((mod) => {
                  const mi = mod._index;
                  const isExpanded = expandedModules.has(mi);
                  const lessonCount = mod.lessons?.length || 0;
                  return (
                    <div key={mi} className="border-b border-border/60 last:border-b-0">
                      <button
                        type="button"
                        onClick={() => toggleModule(mi)}
                        className="w-full flex items-center gap-2 px-3 py-2.5 hover:bg-muted/30 text-left transition-colors cursor-pointer border-none"
                      >
                        {isExpanded ? <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" /> : <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />}
                        <div className="flex-1 min-w-0">
                          <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Module {mi + 1}</div>
                          <div className="text-xs font-bold text-foreground truncate">{mod.title}</div>
                          <div className="text-[10px] text-muted-foreground mt-0.5 font-semibold">{lessonCount} lessons</div>
                        </div>
                      </button>

                      {isExpanded && mod.lessons && (
                        <div className="bg-muted/10">
                          {mod.lessons.map((lesson, li) => {
                            let lessonIdx = 0;
                            for (let m = 0; m < mi; m++) { lessonIdx += course.modules[m].lessons?.length || 0; }
                            lessonIdx += li;
                            const lessonId = `lesson-${lessonIdx}`;
                            const isSelected = selectedLesson?.moduleIndex === mi && selectedLesson.lessonIndex === li;
                            const isDone = completedLessons.has(lessonId);
                            return (
                              <button
                                key={li}
                                ref={(el) => { if (el) lessonRefs.current.set(`${mi}-${li}`, el); }}
                                type="button"
                                onClick={() => handleLessonClick(mi, li)}
                                className={cn(
                                  "w-full flex items-center gap-2 pl-8 pr-3 py-2 text-left transition-colors border-b border-border/40 last:border-b-0 cursor-pointer",
                                  isSelected ? "bg-accent/10 border-l-2 border-l-accent" : "hover:bg-muted/20"
                                )}
                              >
                                <div className={cn(
                                  "w-5 h-5 rounded-full flex items-center justify-center shrink-0",
                                  isDone ? "bg-green-500 text-white" : isSelected ? "bg-accent text-white" : "bg-muted text-muted-foreground"
                                )}>
                                  {isDone ? <Check className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className={cn("text-xs truncate font-semibold", isSelected ? "text-accent" : "text-foreground")}>
                                    {lesson.title}
                                  </div>
                                </div>
                                {lesson.duration && <span className="text-[10px] text-muted-foreground shrink-0 font-semibold">{lesson.duration}m</span>}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

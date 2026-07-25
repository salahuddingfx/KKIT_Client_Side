"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Eye,
  Clock,
  CheckCircle,
  Pin,
  Plus,
  Search,
  Loader2,
  Send,
  X,
} from "lucide-react";
import Link from "next/link";
import { discussionsApi, coursesApi, Discussion, Course } from "@/services/api";
import Container from "@/components/common/Container";
import { Card, CardContent } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import { FadeIn } from "@/components/animations/FadeIn";
import { useAppSelector } from "@/redux/hooks";

function timeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `${weeks}w ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

type DiscussionType = "question" | "discussion" | "announcement";

const TYPE_CONFIG: Record<DiscussionType, { label: string; className: string }> = {
  question: { label: "Question", className: "border-blue-500/30 bg-blue-500/10 text-blue-500" },
  discussion: { label: "Discussion", className: "border-green-500/30 bg-green-500/10 text-green-500" },
  announcement: { label: "Announcement", className: "border-purple-500/30 bg-purple-500/10 text-purple-500" },
};

const FILTERS = ["All", "Questions", "Discussions", "Announcements"] as const;

export default function DiscussionsPage() {
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formContent, setFormContent] = useState("");
  const [formType, setFormType] = useState<DiscussionType>("discussion");
  const [formCourse, setFormCourse] = useState("");

  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    const fetchDiscussions = async () => {
      try {
        const res = await discussionsApi.getAll();
        setDiscussions((res.data as Discussion[]) || []);
      } catch {
        setDiscussions([]);
      } finally {
        setLoading(false);
      }
    };
    const fetchCourses = async () => {
      try {
        const res = await coursesApi.getAll();
        setCourses((res.data as Course[]) || []);
      } catch {
        setCourses([]);
      }
    };
    fetchDiscussions();
    fetchCourses();
  }, []);

  const handleCreate = async () => {
    if (!formTitle.trim() || !formContent.trim()) return;
    setSubmitting(true);
    try {
      const payload: Record<string, unknown> = {
        title: formTitle.trim(),
        content: formContent.trim(),
        type: formType,
      };
      if (formCourse) payload.course = formCourse;
      const res = await discussionsApi.create(payload);
      if (res.data) {
        setDiscussions((prev) => [res.data as Discussion, ...prev]);
      }
      setFormTitle("");
      setFormContent("");
      setFormType("discussion");
      setFormCourse("");
      setShowForm(false);
    } catch {
      // error handled silently
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = discussions.filter((d) => {
    const matchesSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeFilter === "All") return matchesSearch;
    if (activeFilter === "Questions") return matchesSearch && d.type === "question";
    if (activeFilter === "Discussions") return matchesSearch && d.type === "discussion";
    if (activeFilter === "Announcements") return matchesSearch && d.type === "announcement";
    return matchesSearch;
  });

  const pinned = filtered.filter((d) => d.isPinned);
  const unpinned = filtered.filter((d) => !d.isPinned);

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-10 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8 mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Community Q&A</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground leading-tight">
            Connect & grow with fellow engineers.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Ask questions, share code insights, and get support directly from instructors and peers.
          </p>
          <div className="flex justify-center mt-4 text-xs text-muted-foreground font-semibold gap-2">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-foreground">Discussions</span>
          </div>
        </div>

        {/* Action rows */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
          <div className="relative flex-1 w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search discussions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-4 rounded-lg border border-border bg-background text-sm placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
          <Button onClick={() => setShowForm(!showForm)} className="gap-2 w-full sm:w-auto justify-center cursor-pointer">
            {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {showForm ? "Cancel" : "New Discussion"}
          </Button>
        </div>

        {/* Create form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-8"
            >
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-base font-bold text-foreground">Start a New Discussion</h3>
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-xxs font-bold text-muted-foreground uppercase">Discussion Title</span>
                      <Input
                        placeholder="What's your question or topic?"
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xxs font-bold text-muted-foreground uppercase">Content Details</span>
                      <Textarea
                        placeholder="Describe your topic in detail..."
                        rows={4}
                        value={formContent}
                        onChange={(e) => setFormContent(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-xxs font-bold text-muted-foreground uppercase">Discussion Type</span>
                        <Select
                          value={formType}
                          onChange={(e) => setFormType(e.target.value as DiscussionType)}
                          options={[
                            { value: "question", label: "Question" },
                            { value: "discussion", label: "Discussion" },
                            { value: "announcement", label: "Announcement" },
                          ]}
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-xxs font-bold text-muted-foreground uppercase">Course Tag (optional)</span>
                        <Select
                          value={formCourse}
                          onChange={(e) => setFormCourse(e.target.value)}
                          placeholder="Select a course"
                          options={courses.map((c) => ({ value: c._id, label: c.title }))}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <Button
                        onClick={handleCreate}
                        disabled={!formTitle.trim() || !formContent.trim() || submitting}
                        className="gap-2 cursor-pointer"
                      >
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                        Post Discussion
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                activeFilter === filter
                  ? "bg-accent border-accent text-white"
                  : "bg-muted/40 border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Discussions List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-border rounded-3xl">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-40" />
            <h3 className="text-base font-bold text-foreground mb-2">No discussions found</h3>
            <p className="text-xs text-muted-foreground">
              {searchQuery ? "Try adjusting your search query." : "Be the first to start a discussion!"}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {[...pinned, ...unpinned].map((discussion, index) => (
              <FadeIn key={discussion._id} delay={index * 0.05}>
                <Card className="hover:border-accent/30 transition-all">
                  <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      {discussion.author?.avatar?.url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={discussion.author.avatar.url}
                          alt={discussion.author.name}
                          className="h-10 w-10 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                          <span className="text-sm font-bold text-accent">
                            {discussion.author?.name?.charAt(0)?.toUpperCase() || "?"}
                          </span>
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          {discussion.isPinned && (
                            <Pin className="h-3.5 w-3.5 text-red-500 shrink-0 fill-current" />
                          )}
                          {discussion.isResolved && (
                            <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 fill-current" />
                          )}
                          <h3 className="font-bold text-foreground truncate text-sm sm:text-base leading-snug">
                            {discussion.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap text-xs text-muted-foreground font-semibold">
                          <span>{discussion.author?.name || "Anonymous"}</span>
                          <span>&bull;</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {timeAgo(discussion.createdAt)}
                          </span>
                          {typeof discussion.course === "object" && discussion.course?.title && (
                            <>
                              <span>&bull;</span>
                              <span className="text-accent">{discussion.course.title}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4 shrink-0 sm:self-center font-bold text-xxs uppercase">
                      <Badge variant="outline" className={TYPE_CONFIG[discussion.type]?.className}>
                        {TYPE_CONFIG[discussion.type]?.label}
                      </Badge>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground font-semibold">
                        <span className="flex items-center gap-1">
                          <MessageSquare className="h-3.5 w-3.5" />
                          {discussion.replies?.length || 0}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" />
                          {discussion.views || 0}
                        </span>
                      </div>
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

"use client";

import { useQuery } from "@tanstack/react-query";
import {
  coursesApi,
  servicesApi,
  blogApi,
  portfolioApi,
  teamApi,
  faqsApi,
  pricingApi,
  Course as ApiCourse,
  ServiceItem as ApiService,
  Partner as ApiPartner,
  TeamMember as ApiTeamMember,
  FaqItem as ApiFaq,
  PortfolioItem as ApiPortfolioItem,
  PricingPlan as ApiPricingPlan,
} from "@/services/api";

// Mapping helper functions
function mapApiCourse(c: ApiCourse) {
  return {
    id: c._id,
    title: c.title,
    description: c.shortDescription || c.description,
    category: typeof c.category === "string" ? c.category : (c.category?.name || "General"),
    price: c.discountPrice !== undefined ? c.discountPrice : c.price,
    thumbnail: c.thumbnail?.url || "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
    rating: c.rating?.average || 4.5,
    duration: c.totalDuration ? `${Math.floor(c.totalDuration / 60)}h ${c.totalDuration % 60}m` : "12h 30m",
    instructor: c.instructor?.name || "Instructor",
    lectures: c.totalLessons || c.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 10,
  };
}

function mapApiService(s: ApiService) {
  return {
    id: s._id,
    title: s.title,
    description: s.shortDescription || s.description,
    price: s.price || 0,
    iconName: s.icon || "Globe",
    details: s.features || [],
  };
}

function mapApiBlog(b: any) {
  return {
    id: b._id || b.slug,
    title: b.title,
    description: b.excerpt || "",
    content: b.content,
    author: b.author?.name || "KKIT Team",
    date: b.publishedAt ? new Date(b.publishedAt).toLocaleDateString() : new Date(b.createdAt).toLocaleDateString(),
    category: b.category || "General",
    thumbnail: b.thumbnail?.url || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    readTime: `${Math.max(1, Math.ceil((b.content || "").split(/\s+/).length / 200))} min read`,
  };
}

function mapApiPortfolio(p: ApiPortfolioItem) {
  return {
    id: p._id,
    title: p.title,
    description: p.shortDescription || p.description,
    category: p.category,
    client: p.client || "Self-driven",
    date: p.duration || "2026",
    image: p.image?.url || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    link: p.liveUrl || "#",
    tags: p.technologies || [],
    details: p.description,
  };
}

function mapApiTeam(t: ApiTeamMember) {
  return {
    id: t._id,
    name: t.name,
    role: t.designation || "Expert Developer",
    bio: t.bio || "KKIT Team member.",
    image: t.avatar?.url || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
    socialLinks: {
      github: t.socialLinks?.github || "",
      twitter: t.socialLinks?.twitter || "",
      linkedin: t.socialLinks?.linkedin || "",
    },
  };
}

function mapApiFaq(f: ApiFaq) {
  return {
    id: f._id,
    question: f.question,
    answer: f.answer,
  };
}

// React Query Hooks connecting to Real Backend
export function useCourses() {
  return useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      const res = await coursesApi.getAll({ status: "published" });
      return (res.data || []).map(mapApiCourse);
    },
  });
}

export function useCourse(id: string) {
  return useQuery({
    queryKey: ["course", id],
    queryFn: async () => {
      try {
        const res = await coursesApi.getById(id);
        if (res.success && res.data) {
          return mapApiCourse(res.data);
        }
      } catch {
        const res = await coursesApi.getBySlug(id);
        if (res.success && res.data) {
          return mapApiCourse(res.data);
        }
      }
      return undefined;
    },
  });
}

export function useServices() {
  return useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const res = await servicesApi.getAll();
      return (res.data || []).map(mapApiService);
    },
  });
}

export function useService(id: string) {
  return useQuery({
    queryKey: ["service", id],
    queryFn: async () => {
      const res = await servicesApi.getAll();
      const items = (res.data || []).map(mapApiService);
      return items.find((s) => s.id === id);
    },
  });
}

export function useBlogs() {
  return useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      const res = await blogApi.getAll({ status: "published" });
      return (res.data || []).map(mapApiBlog);
    },
  });
}

export function useBlog(id: string) {
  return useQuery({
    queryKey: ["blog", id],
    queryFn: async () => {
      try {
        const res = await blogApi.getBySlug(id);
        if (res.success && res.data) {
          return mapApiBlog(res.data);
        }
      } catch {
        const res = await blogApi.getAll({ status: "published" });
        const items = (res.data || []).map(mapApiBlog);
        return items.find((b) => b.id === id);
      }
      return undefined;
    },
  });
}

export function usePortfolio() {
  return useQuery({
    queryKey: ["portfolio"],
    queryFn: async () => {
      const res = await portfolioApi.getAll();
      return (res.data || []).map(mapApiPortfolio);
    },
  });
}

export function usePortfolioItem(id: string) {
  return useQuery({
    queryKey: ["portfolioItem", id],
    queryFn: async () => {
      const res = await portfolioApi.getAll();
      const items = (res.data || []).map(mapApiPortfolio);
      return items.find((p) => p.id === id);
    },
  });
}

export function useTeam() {
  return useQuery({
    queryKey: ["team"],
    queryFn: async () => {
      const res = await teamApi.getAll({ status: "active" });
      return (res.data || []).map(mapApiTeam);
    },
  });
}

export function useFaqs() {
  return useQuery({
    queryKey: ["faqs"],
    queryFn: async () => {
      const res = await faqsApi.getAll();
      return (res.data || []).map(mapApiFaq);
    },
  });
}

export function usePricingPlans() {
  return useQuery({
    queryKey: ["pricingPlans"],
    queryFn: async () => {
      const res = await pricingApi.getAll({ status: "active" });
      return res.data || [];
    },
  });
}

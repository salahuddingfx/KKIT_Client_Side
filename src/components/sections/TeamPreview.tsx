"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTeam } from "@/hooks/useApi";
import Container from "../common/Container";
import TeamCard from "../cards/TeamCard";
import Button from "../ui/Button";
import Skeleton from "../ui/Skeleton";
import ErrorState from "../common/ErrorState";

export default function TeamPreview() {
  const { data: team, isLoading, error, refetch } = useTeam();

  return (
    <section className="py-20 bg-muted/10 relative">
      <Container className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/60 pb-8">
          <div className="space-y-3 max-w-xl text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Our Educators</span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
              Meet our team of industry practitioners.
            </h2>
          </div>
          <Link href="/team">
            <Button variant="outline" className="gap-2">
              <span>All Mentors</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Team Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Skeleton className="h-72 rounded-xl" />
            <Skeleton className="h-72 rounded-xl" />
            <Skeleton className="h-72 rounded-xl" />
            <Skeleton className="h-72 rounded-xl" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team?.slice(0, 4).map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

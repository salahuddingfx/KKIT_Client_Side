"use client";

import React from "react";
import { useTeam } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import TeamCard from "@/components/cards/TeamCard";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";

export default function TeamPage() {
  const { data: team, isLoading, error, refetch } = useTeam();

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-12 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Our Educators</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground">
            Meet the KKIT engineering mentors.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Our instructors are practicing senior developers, DevOps leads, and interface designers with extensive real-world experience building robust platforms.
          </p>
        </div>

        {/* Team Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Skeleton className="h-72 rounded-xl" />
            <Skeleton className="h-72 rounded-xl" />
            <Skeleton className="h-72 rounded-xl" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team?.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

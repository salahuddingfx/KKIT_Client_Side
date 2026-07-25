"use client";

import React, { use } from "react";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { GithubIcon, TwitterIcon, LinkedinIcon } from "@/components/common/SocialIcons";
import { useTeam } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";

export default function TeamMemberProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { data: team, isLoading, error, refetch } = useTeam();

  const member = team?.find((t) => t.id === resolvedParams.id);

  if (isLoading) {
    return (
      <div className="py-24 bg-background">
        <Container className="space-y-6">
          <Skeleton className="h-8 w-40 animate-pulse" />
          <Skeleton className="h-28 w-28 rounded-full animate-pulse" />
          <Skeleton className="h-10 w-96 animate-pulse" />
        </Container>
      </div>
    );
  }

  if (error || !member) {
    return (
      <div className="py-24 bg-background">
        <Container>
          <ErrorState
            title="Instructor Not Found"
            description="The requested instructor profile does not exist."
            onAction={refetch}
          />
        </Container>
      </div>
    );
  }

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-12 text-left">
        {/* Back Link */}
        <Link href="/team" className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors group">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Team</span>
        </Link>

        {/* Profile Card Info */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 border-b border-border pb-8">
          <div className="relative h-32 w-32 rounded-full overflow-hidden border-4 border-accent/20 bg-muted shrink-0 shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={member.image} alt={member.name} className="h-full w-full object-cover" />
          </div>

          <div className="space-y-4 flex-1 text-center md:text-left">
            <div className="space-y-1">
              <h1 className="font-heading font-black text-2xl sm:text-3xl tracking-tight text-foreground">
                {member.name}
              </h1>
              <p className="text-sm text-accent font-bold uppercase tracking-wider">{member.role}</p>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
              {member.bio}
            </p>

            {/* Socials */}
            <div className="flex items-center justify-center md:justify-start gap-4">
              {member.socialLinks.github && (
                <a href={member.socialLinks.github} className="text-muted-foreground hover:text-foreground p-1 transition-colors">
                  <GithubIcon size={20} />
                </a>
              )}
              {member.socialLinks.twitter && (
                <a href={member.socialLinks.twitter} className="text-muted-foreground hover:text-foreground p-1 transition-colors">
                  <TwitterIcon size={20} />
                </a>
              )}
              {member.socialLinks.linkedin && (
                <a href={member.socialLinks.linkedin} className="text-muted-foreground hover:text-foreground p-1 transition-colors">
                  <LinkedinIcon size={20} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Credentials */}
        <div className="space-y-6 max-w-2xl">
          <h2 className="font-heading font-bold text-xl text-foreground">Verified Credentials</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
              <Check className="h-5 w-5 text-accent shrink-0" />
              <span className="text-xs font-semibold text-foreground">10+ Years Industry Experience</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
              <Check className="h-5 w-5 text-accent shrink-0" />
              <span className="text-xs font-semibold text-foreground">Active Open Source Maintainer</span>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

"use client";

import React from "react";
import { GithubIcon, TwitterIcon, LinkedinIcon } from "@/components/common/SocialIcons";
import GlowingCard from "@/components/animations/GlowingCard";
import { TeamMember } from "@/services/mockData";

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({ member }: TeamCardProps) {
  return (
    <GlowingCard className="p-5 flex flex-col items-center text-center">
      {/* Avatar Pic */}
      <div className="relative h-28 w-28 rounded-full overflow-hidden mb-4 border-2 border-accent/20 bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.image}
          alt={member.name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Identity */}
      <div className="space-y-1">
        <h4 className="font-heading font-bold text-base text-foreground group-hover:text-accent transition-colors">
          {member.name}
        </h4>
        <p className="text-xs text-accent font-semibold uppercase tracking-wider">{member.role}</p>
      </div>

      <p className="text-xs text-muted-foreground mt-3 leading-relaxed max-w-xs">{member.bio}</p>

      {/* Social Links */}
      <div className="flex items-center gap-3 mt-4">
        {member.socialLinks.github && (
          <a
            href={member.socialLinks.github}
            className="text-muted-foreground hover:text-foreground transition-colors p-1"
          >
            <GithubIcon size={16} />
          </a>
        )}
        {member.socialLinks.twitter && (
          <a
            href={member.socialLinks.twitter}
            className="text-muted-foreground hover:text-foreground transition-colors p-1"
          >
            <TwitterIcon size={16} />
          </a>
        )}
        {member.socialLinks.linkedin && (
          <a
            href={member.socialLinks.linkedin}
            className="text-muted-foreground hover:text-foreground transition-colors p-1"
          >
            <LinkedinIcon size={16} />
          </a>
        )}
      </div>
    </GlowingCard>
  );
}

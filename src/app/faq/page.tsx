"use client";

import React from "react";
import { useFaqs } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import Accordion from "@/components/ui/Accordion";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";

export default function FAQPage() {
  const { data: faqs, isLoading, error, refetch } = useFaqs();

  const accordionItems =
    faqs?.map((faq) => ({
      id: faq.id,
      title: faq.question,
      content: faq.answer,
    })) || [];

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-12 text-left max-w-4xl">
        {/* Header */}
        <div className="space-y-4 border-b border-border pb-8 text-center mx-auto max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">FAQ Directory</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Find immediate guidelines on our coding courses, software consultancy, payment policies, and certifications.
          </p>
        </div>

        {/* FAQs */}
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-12 rounded-xl" />
            <Skeleton className="h-12 rounded-xl" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : (
          <Accordion items={accordionItems} />
        )}
      </Container>
    </div>
  );
}

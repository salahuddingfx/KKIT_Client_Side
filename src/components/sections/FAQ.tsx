"use client";

import React from "react";
import Link from "next/link";
import { useFaqs } from "@/hooks/useApi";
import Container from "../common/Container";
import Accordion from "../ui/Accordion";
import Skeleton from "../ui/Skeleton";
import ErrorState from "../common/ErrorState";

export default function FAQ() {
  const { data: faqs, isLoading, error, refetch } = useFaqs();

  const accordionItems =
    faqs?.map((faq) => ({
      id: faq.id,
      title: faq.question,
      content: faq.answer,
    })) || [];

  return (
    <section className="py-20 bg-muted/10 relative" id="faq">
      <Container className="flex flex-col gap-12 max-w-4xl">
        <div className="space-y-3 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Frequently Asked Questions</span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
            Clear responses to common queries.
          </h2>
        </div>

        {/* FAQs list */}
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-12 rounded-xl" />
            <Skeleton className="h-12 rounded-xl" />
            <Skeleton className="h-12 rounded-xl" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : (
          <div className="space-y-6">
            <Accordion items={accordionItems} />
            <p className="text-center text-xs text-muted-foreground">
              Have additional questions? Read our full list on the{" "}
              <Link href="/faq" className="text-accent hover:underline font-semibold">
                FAQ Page
              </Link>{" "}
              or{" "}
              <Link href="/contact" className="text-accent hover:underline font-semibold">
                contact support
              </Link>
              .
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}

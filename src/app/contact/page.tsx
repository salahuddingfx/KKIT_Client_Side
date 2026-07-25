"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { contactApi } from "@/services/api";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

const contactSchema = zod.object({
  name: zod.string().min(2, "Name must be at least 2 characters"),
  email: zod.string().email("Please enter a valid email address"),
  subject: zod.string().min(4, "Subject must be at least 4 characters"),
  message: zod.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = zod.infer<typeof contactSchema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {
      const response = await contactApi.send(data);
      if (response.success) {
        toast.success("Message sent successfully!", {
          description: "Our engineering leads will respond within 24 hours.",
        });
        reset();
      } else {
        throw new Error(response.message || "Failed to send message");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to send message. Please try again.");
    }
  };

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-16 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Contact Support</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground leading-tight">
            Initiate a project consult or training inquiry.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Have questions about syllabus structures, custom corporate training programs, or hiring our dedicated development agency? Drop us a line.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="font-heading font-bold text-xl text-foreground">Inquiries & Office</h2>
            <div className="space-y-6 text-sm text-muted-foreground">
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-xl bg-accent/5 flex items-center justify-center text-accent shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-foreground">Email Channels</h4>
                  <p>support@kkit.com</p>
                  <p>sales@kkit.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-xl bg-accent/5 flex items-center justify-center text-accent shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-foreground">Phone Support</h4>
                  <p>+1 (555) 432-8900</p>
                  <p>Mon - Fri, 9am - 6pm EST</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-xl bg-accent/5 flex items-center justify-center text-accent shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-foreground">HQ Office</h4>
                  <p>100 Pine Street, Suite 1250</p>
                  <p>San Francisco, CA 94111</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-7 space-y-5 p-8 border border-border bg-card rounded-3xl shadow-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-xxs font-bold text-muted-foreground uppercase">Your Name</span>
                <Input placeholder="John Doe" error={errors.name?.message} {...register("name")} />
              </div>
              <div className="space-y-1">
                <span className="text-xxs font-bold text-muted-foreground uppercase">Email Address</span>
                <Input type="email" placeholder="john@example.com" error={errors.email?.message} {...register("email")} />
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-xxs font-bold text-muted-foreground uppercase">Subject</span>
              <Input placeholder="Consultation request / bootcamp questions" error={errors.subject?.message} {...register("subject")} />
            </div>

            <div className="space-y-1">
              <span className="text-xxs font-bold text-muted-foreground uppercase">Message</span>
              <Textarea placeholder="Explain your project details or inquiries..." rows={5} error={errors.message?.message} {...register("message")} />
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full gap-2 justify-center">
              <span>Send Message</span>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Container>
    </div>
  );
}

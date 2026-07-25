import React from "react";
import { Award, Terminal, Compass, Briefcase } from "lucide-react";
import Container from "../common/Container";

const FEATURES = [
  {
    title: "Senior Tech Instructors",
    description: "Learn from practicing staff developers, DevOps architects, and team mentors with real project track records.",
    icon: <Award className="h-5 w-5 text-accent" />,
  },
  {
    title: "Production Curriculums",
    description: "Skip simple variables. Build actual projects matching production systems, from setup configurations to deployment pipelines.",
    icon: <Terminal className="h-5 w-5 text-accent" />,
  },
  {
    title: "Interactive Sandbox Labs",
    description: "Every course features comprehensive sandboxes, source code, CI tests, and interactive prototype templates.",
    icon: <Compass className="h-5 w-5 text-accent" />,
  },
  {
    title: "Dedicated Career Support",
    description: "Get assistance optimizing your developer profile, CV reviews, portfolio showcases, and corporate network matching.",
    icon: <Briefcase className="h-5 w-5 text-accent" />,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-background relative">
      <Container className="flex flex-col gap-12">
        <div className="space-y-3 max-w-xl text-left border-b border-border/60 pb-8 w-full">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Value Proposition</span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
            Why engineers prefer the KKIT platform.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="group p-6 rounded-2xl border border-border bg-card hover:shadow-md transition-all duration-300 flex flex-col justify-between text-left gap-8"
            >
              <div className="h-10 w-10 rounded-lg bg-accent/5 flex items-center justify-center">
                {feat.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

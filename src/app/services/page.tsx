"use client";

import Footer from "@/components/layout/Footer";
import ServicesHero from "@/components/parts/services/ServicesHero";
import ProcessTimeline from "@/components/parts/services/ProcessTimeline";
import ServicesGrid from "@/components/parts/services/ServicesGrid";
import ServicesCTA from "@/components/parts/services/ServicesCTA";
import {
  Palette,
  Code2,
  Layers,
  Package,
  Database,
  Globe,
} from "lucide-react";
import Container from "@/components/layout/Container";
import Header from "@/components/layout/Header";

export default function ServicesPage() {
  const services = [
    {
      icon: Palette,
      title: "Product Design",
      tag: "Figma",
      desc: "We translate your ideas into refined, user-tested interfaces using Figma — complete with interactive prototypes, design tokens, and handoff-ready specs. Every screen is crafted with real user flows in mind.",
      color: "from-pink-500/20 to-rose-600/20",
      border: "border-pink-500/20",
      iconColor: "text-pink-400",
    },
    {
      icon: Code2,
      title: "Web Development",
      tag: "React / Next.js",
      desc: "From single-page apps to full-featured marketing sites, we build with React and Next.js — server components, app router, TypeScript end-to-end, and Vercel deployments that score 100 on Lighthouse.",
      color: "from-cyan-500/20 to-blue-600/20",
      border: "border-cyan-500/20",
      iconColor: "text-cyan-400",
    },
    {
      icon: Layers,
      title: "Design Systems",
      tag: "Tailwind CSS",
      desc: "We build component libraries and design systems that keep your product consistent as it grows. Tailwind-first, token-driven, and fully documented so your team can move fast without breaking things.",
      color: "from-sky-500/20 to-cyan-600/20",
      border: "border-sky-500/20",
      iconColor: "text-sky-400",
    },
    {
      icon: Package,
      title: "Backend & CMS",
      tag: "Payload CMS",
      desc: "Need a content-managed site or a custom API? We build headless CMS setups with Payload — giving your team a powerful admin panel while keeping the frontend fully decoupled and fast.",
      color: "from-violet-500/20 to-purple-600/20",
      border: "border-violet-500/20",
      iconColor: "text-violet-400",
    },
    {
      icon: Database,
      title: "Database & Auth",
      tag: "Supabase",
      desc: "We architect Postgres databases with Supabase — row-level security, realtime subscriptions, edge functions, and OAuth-ready authentication. Production-grade from day one.",
      color: "from-emerald-500/20 to-green-600/20",
      border: "border-emerald-500/20",
      iconColor: "text-emerald-400",
    },
    {
      icon: Globe,
      title: "Full-Stack Delivery",
      tag: "End-to-end",
      desc: "For teams who want a single partner for everything: we scope, design, build, deploy, and hand over fully documented repositories. One team, one contract, no handoff gaps.",
      color: "from-blue-500/20 to-indigo-600/20",
      border: "border-blue-500/20",
      iconColor: "text-blue-400",
    },
  ];

  return (
    <div className="bg-[#070e1a] text-white min-h-screen">
      <Container>
        <Header/>
      </Container>

      <ServicesHero />
      <ProcessTimeline />
      <ServicesGrid services={services} />
      <ServicesCTA />
      <Footer />

      <style jsx>{`
        .bg-gradient-radial {
          background: radial-gradient(ellipse at center, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
}

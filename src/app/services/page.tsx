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
      title: "App Design",
      tag: "Figma",
      desc: "We translate your ideas into polished, user-tested UI's using Figma — with prototypes. Every design is done with real user gestures in mind and latest standarts.",
      color: "from-pink-500/20 to-rose-600/20",
      border: "border-pink-500/20",
      iconColor: "text-pink-400",
    },
    {
      icon: Code2,
      title: "Web Development",
      tag: "React / Next.js",
      desc: "From SPA's to fully-backed marketing sites, we build with React and Next.js — server components, app router, TypeScript, and deployment at any service you wish.",
      color: "from-cyan-500/20 to-blue-600/20",
      border: "border-cyan-500/20",
      iconColor: "text-cyan-400",
    },
    {
      icon: Layers,
      title: "Design Systems",
      tag: "Tailwind CSS",
      desc: "We utilize component libraries and design systems that keep your product stable as it grows. It allows to keep things easy to maintain while allows users to have beatiful and familiar UI habits.",
      color: "from-sky-500/20 to-cyan-600/20",
      border: "border-sky-500/20",
      iconColor: "text-sky-400",
    },
    {
      icon: Package,
      title: "CMS",
      tag: "Directus / Ghost CMS",
      desc: "Need a heavily content-oriented site? We build headless CMS setups with Directus — giving your team a simple powerful admin panel while keeping the frontend completely separated.",
      color: "from-violet-500/20 to-purple-600/20",
      border: "border-violet-500/20",
      iconColor: "text-violet-400",
    },
    {
      icon: Database,
      title: "Database & Auth",
      tag: "Supabase",
      desc: "We make Postgres databases with Supabase — RLS, automatizations, 100% normalized, and OAuth-ready authentication.",
      color: "from-emerald-500/20 to-green-600/20",
      border: "border-emerald-500/20",
      iconColor: "text-emerald-400",
    },
    {
      icon: Globe,
      title: "Full-Stack Delivery",
      tag: "All included",
      desc: "For teams who want a comprehensive solution: we listen, design, build, deploy, and give you full access to your project. Source code with docs, CMS, everything. One team, one deal, no MITM.",
      color: "from-blue-500/20 to-indigo-600/20",
      border: "border-blue-500/20",
      iconColor: "text-blue-400",
    },
  ];

  return (
    <div className="bg-[#070e1a] text-white min-h-screen">
      <Header/>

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

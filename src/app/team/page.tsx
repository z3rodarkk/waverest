import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Crown } from "lucide-react";
import Image from "next/image";

type TeamMember = {
  name: string;
  role: string;
  title: string;
  image?: string;
  disciplines: string[];
  bio: string;
  ownership: string[];
  accent: {
    avatar: string;
    badge: string;
    dot: string;
  };
};

const team: TeamMember[] = [
  {
    name: "Roman",
    role: "Founder",
    title: "Full-Stack & Design",
    image: "/roman.jpg",
    disciplines: ["Look", "Functionality", "Optimizations", "Design", "Architecture"],
    bio: "Handles everything from the first sketches to deployment. Owns the visual language and the actual functionality.",
    ownership: [
      "UI/UX and Figma prototyping",
      "React & Next.js frontend development",
      "Mobile, SEO, accessibility optimizer",
      "Delivery and docs",
    ],
    accent: {
      avatar: "bg-red-600",
      badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/25",
      dot: "bg-cyan-400",
    },
  },
  {
    name: "Kirill",
    role: "Co-founder",
    title: "Backend & Marketing",
    disciplines: ["Supabase / Postgres", "Infrastructure", "Growth"],
    bio: "Owns the data layer and the business presence. Keeps the backend stuff reinforced and manages marketing.",
    ownership: [
      "Database design, RLS policies, Content-management",
      "Servers infrastructure",
      "Marketing strategies and social media publishing",
      "Business operations and client relations",
    ],
    accent: {
      avatar: "bg-red-600",
      badge: "bg-blue-500/10 text-blue-400 border-blue-500/25",
      dot: "bg-blue-400",
    },
  },
];

export default function TeamPage() {
  return (
    <div className="bg-[#070e1a] text-white min-h-screen">
      <Header />

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24 max-lg:py-14">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-radial from-cyan-500/15 via-blue-600/8 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-9/10 mx-auto px-6">
          <Badge className="mb-2">Our Team</Badge>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div className="flex-1">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] mb-6">
                Meet the{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  founders
                </span>{" "}
                <br className="max-sm:hidden" />
                behind Waverest.
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mb-8 lg:mb-0">
                A two-person studio. No account managers, no outsourcing, no
                middlemen. Every project is handled end-to-end by the same people
                who built this site.
              </p>

              {/* Stats - Mobile: below text */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:hidden gap-3 mt-8">
                {[
                  { value: "4", label: "Projects delivered" },
                  { value: "3+", label: "Years of experience" },
                  { value: "5", label: "Languages we speak natively" },
                  { value: "7+", label: "Modern tools in our stack" },
                ].map(({ value, label }) => (
                  <div key={label} className="card-glow-wrapper">
                    <Card className="p-4 !border-0 flex items-center justify-center" hover={false}>
                      <div className="text-center">
                        <p className="text-3xl font-extrabold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent mb-1">
                          {value}
                        </p>
                        <p className="text-sm text-slate-300 font-medium">{label}</p>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats - Desktop: right side */}
            <div className="hidden lg:grid grid-cols-2 gap-4 w-4/10">
              {[
                { value: "4", label: "Projects delivered" },
                { value: "3+", label: "Years of experience" },
                { value: "5", label: "Languages we speak natively" },
                { value: "7+", label: "Modern tools in our stack" },
              ].map(({ value, label }) => (
                <div key={label} className="card-glow-wrapper">
                  <Card className="p-4 !border-0 flex items-center justify-center" hover={false}>
                    <div className="text-center">
                      <p className="text-4xl font-extrabold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent mb-2">
                        {value}
                      </p>
                      <p className="text-base text-slate-300 font-medium">{label}</p>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── About Us ──────────────────────────────────────── */}
      <section className="bg-[#060c16] py-24 max-lg:py-14">
        <div className="max-w-9/10 mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <Badge className="mb-5">About Us</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Who we are
              </h2>
              <div>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Waverest is a remote digital studio evolving since 2023. Firstly, we were known as a hellpc, sooner we became cosmic,
                    and finally we are waverest. Every rebranding was a knowledge and significant tech stack change - from only HTML CSS JS PHP to the most modern and bleeding-edge tools.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  We work across design, full-stack engineering, and backend
                  infrastructure. Everything ships from the same two people who
                  scoped it. That means faster decisions, tighter quality,
                  and a single point of contact from kickoff to launch.
                </p>
              </div>
            </div>

            {/* Animated Logo */}
            <div className="flex items-center justify-end flex-1">
              <Image
                src="/logo-dot-wave.svg"
                alt="Waverest animated logo"
                width={600}
                height={400}
                className="w-full h-auto max-w-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Team Members ──────────────────────────────────── */}
      <section className="py-24 max-lg:py-14">
        <div className="max-w-9/10 mx-auto px-6">
          <Badge className="mb-5">It's yours</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 flex items-center gap-3">
            Two people. Full ownership.
            <span className="relative">
              <Crown className="w-8 h-8 text-cyan-400" />
              <span 
                className="absolute -top-5 -right-1 text-cyan-300 text-xl"
                style={{ animation: "sparkle 2s ease-in-out infinite" }}
              >
                ✦
              </span>
              <span 
                className="absolute -top-3 -left-1 text-cyan-400 text-sm"
                style={{ animation: "sparkle 2s ease-in-out infinite 0.7s" }}
              >
                ✦
              </span>
              <span 
                className="absolute top-3 -right-3 text-sky-300 text-base"
                style={{ animation: "sparkle 2s ease-in-out infinite 1.3s" }}
              >
                ✦
              </span>
            </span>
          </h2>

          {/* Ownership explanation */}
          <div className="mb-12 max-w-3xl">
            <p className="text-slate-300 leading-relaxed mb-4">
              When we say ownership, we mean it literally. Every project we deliver includes:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Full source code + github repository",
                "Domain registration on your credentals",
                "Hosting under your account",
                "Database credentials and backups",
                "Design files and assets",
                "Complete documentation"
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-slate-400">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-slate-400 text-sm mt-4">
              No agency lock-in. No SaaS subscriptions or any BS to keep running your own business website. You own it, you control it. From the other side - that will be only <b>your</b> responsibility to keep hosting (VPS), domain and your custom services you asked to integrate being paid to keep things running.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {team.map((member) => (
              <Card key={member.name} className="p-8" hover={false}>
                {/* Avatar + name */}
                <div className="flex items-center gap-4 mb-6">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-2xl object-cover flex-shrink-0"
                    />
                  ) : (
                    <div
                      className={`w-14 h-14 rounded-2xl ${member.accent.avatar} flex items-center justify-center text-white text-xl font-black flex-shrink-0`}
                    >
                      {member.name[0]}
                    </div>
                  )}
                  <div>
                    <p className="text-white font-bold text-xl leading-tight">
                      {member.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${member.accent.badge}`}
                      >
                        {member.role}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Title + disciplines */}
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  {member.title}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {member.disciplines.map((d) => (
                    <span
                      key={d}
                      className="text-xs px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-400"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                {/* Bio */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {member.bio}
                </p>

                {/* Ownership */}
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    Owns end-to-end
                  </p>
                  <ul className="flex flex-col gap-2">
                    {member.ownership.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-400"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500/60 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

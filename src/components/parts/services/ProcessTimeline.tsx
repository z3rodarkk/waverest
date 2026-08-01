import { ChevronRight } from "lucide-react";

export default function ProcessTimeline() {
  const process = [
    { step: "01", title: "Observe", desc: "We learn your goals, users, and requirements." },
    { step: "02", title: "Design", desc: "Figma prototypes, reviewed and iterated with you." },
    { step: "03", title: "Build", desc: "Progressive development, reviews and your periodic feedback." },
    { step: "04", title: "Ship", desc: "Monitoring, support and deployment." },
  ];

  return (
    <section className="py-12 bg-[#060c16] border-y border-cyan-500/8">
      <div className="max-w-9/10 mx-auto px-6">
        <div className="flex flex-wrap gap-6">
          {process.map(({ step, title, desc }, i) => (
            <div key={step} className="flex gap-4 items-start flex-1 min-w-[160px]">
              <span className="text-3xl font-black text-cyan-500/30 leading-none mt-1 tabular-nums">
                {step}
              </span>
              <div>
                <p className="font-bold text-white mb-1">{title}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
              </div>
              <ChevronRight size={16} className="text-slate-600 mt-1 ml-auto flex-shrink-0 last:hidden" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

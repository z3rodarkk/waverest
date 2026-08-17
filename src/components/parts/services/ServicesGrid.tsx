"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@heroui/react";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  tag: string;
  desc: string;
  color: string;
  border: string;
  iconColor: string;
}

interface ServicesGridProps {
  services: Service[];
}

export default function ServicesGrid({ services }: ServicesGridProps) {
  const router = useRouter();

  return (
    <section className="py-24 max-lg:py-12">
      <div className="max-w-9/10 mx-auto px-6">
        <div className="flex flex-wrap gap-6">
          {services.map(({ icon: Icon, title, tag, desc, color, border, iconColor }) => (
            <Card key={title} hover={false} className="p-8 flex flex-col gap-5 flex-1 min-w-[320px] transition-colors duration-300 hover:border-cyan-500">
              <div className="flex items-start justify-between">
                <div
                  className={`w-[52px] h-[52px] rounded-xl bg-gradient-to-br flex items-center justify-center border ${color} ${border}`}
                >
                  <Icon size={22} className={iconColor} />
                </div>
                <span className="text-xs font-semibold text-slate-500 bg-[#162032] px-2.5 py-1 rounded-lg border border-white/5">
                  {tag}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              </div>
              <div className="mt-auto pt-2">
                <Button
                  variant="ghost"
                  disableRipple
                  onClick={() => router.push("/contact")}
                   className="text-cyan-400 font-semibold p-0 h-auto min-w-0 inline-flex items-center gap-1 hover:bg-transparent"
                >
                  <span className="inline-flex items-center gap-1 group/btn">
                    Learn more
                    <ArrowRight size={14} className="transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Card } from "@/components/ui/Card";
import { Mail, Globe, MapPin, CheckCircle2 as CheckCircle } from "lucide-react";
import {Camera, LogoGithub, LogoTelegram} from "@gravity-ui/icons";

export default function ContactSidebar() {
  const contactItems = [
    { icon: Mail, label: "Email", value: "waverest.contact@gmail.com", href: "mailto:waverest.contact@gmail.com" },
    { icon: Globe, label: "Website", value: "waverest.org", href: "https://waverest.org" },
    { icon: MapPin, label: "Location", value: "Remote — worldwide", href: undefined },
  ];

  const socials = [
    { icon: LogoGithub, label: "GitHub", href: "https://github.com/waverest-official" },
    { icon: LogoTelegram, label: "Telegram", href: "https://t.me/waverest_en" },
    { icon: Camera, label: "Instagram", href: "https://www.instagram.com/_waverest/" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <Card className="p-8" hover={false}>
        <h3 className="text-base font-bold text-white mb-6">Contact details</h3>
        <div className="flex flex-col gap-5">
          {contactItems.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <Icon size={15} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    className="text-sm text-sky-200 hover:text-cyan-400 transition-colors"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-sm text-sky-200">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-cyan-500/10">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
            Follow us
          </p>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-lg bg-[#162032] border border-cyan-500/15 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all duration-200"
              >
                <Icon width={15} height={15} />
              </a>
            ))}
          </div>
        </div>
      </Card>

      <Card className="p-8 overflow-hidden relative min-h-44" hover={false}>
        <svg
          viewBox="0 0 150 80"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <title>Animated wave background</title>
          <style>{`
            @keyframes waveMove {
              from { transform: translateX(-90px); }
              to { transform: translateX(85px); }
            }
            .wave0 { animation: waveMove 12s linear infinite 0s; }
            .wave1 { animation: waveMove 15s linear infinite -2s; }
          `}</style>
          <defs>
            <linearGradient id="waveGradient">
              <stop stopColor="#0099ff" />
              <stop offset="1" stopColor="#00c6ff" />
            </linearGradient>
            <path
              id="wavePath"
              d="M -160 40 Q -116 30 -72 40 Q -28 50 16 40 Q 60 30 104 40 Q 148 50 192 40 L 192 80 L -160 80 Z"
            />
          </defs>
          <g>
            <use href="#wavePath" x="48" y="0" fill="url(#waveGradient)" opacity="0.3" className="wave0" />
            <use href="#wavePath" x="68" y="3" fill="url(#waveGradient)" opacity="0.4" className="wave1" />
          </g>
        </svg>

        <div className="relative z-10">
          <p className="text-sm font-semibold text-cyan-300 mb-1">Response time</p>
          <p className="text-3xl font-extrabold text-white">{"< 24h"}</p>
          <p className="text-xs text-slate-300 mt-2 max-w-9/10">
            We take every idea seriously, regardless of complexity / budget / idea.
          </p>
        </div>
      </Card>

      <Card className="p-8" hover={false}>
        <h3 className="text-sm font-bold text-white mb-4">What to include</h3>
        {[
          "A brief description of what you're building",
          "Your ideal timeline (rough is fine)",
          "Your budget range",
          "Any existing design or tech decisions",
        ].map((item) => (
          <div key={item} className="flex items-start gap-2.5 mb-3 last:mb-0">
            <CheckCircle size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-slate-400 leading-relaxed">{item}</p>
          </div>
        ))}
      </Card>
    </div>
  );
}

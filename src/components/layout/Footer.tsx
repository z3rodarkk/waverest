"use client"
import Link from "next/link";
import {Camera, Envelope, LogoGithub, LogoLinkedin, LogoTelegram} from "@gravity-ui/icons";
import { WaveMark } from "@/components/ui/WaveMark";
import getStatus from "@/lib/helpers/getStatus";
import {useEffect, useState} from "react";

export default function Footer() {
  const [isAvaliable, setIsAvailable] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadStatus() {
      try {
        const data = await getStatus();
        if (data) {
          setIsAvailable(data[0].isAvaliable);
        }
      } catch (error) {
        console.error("Failed to load status:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadStatus();
  }, []);
  return (
    <footer className="bg-[#050c17] border-t border-cyan-500/10">
      <div className="mx-auto px-6 py-16 max-w-9/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <WaveMark size={24} />
              <span className="text-base font-bold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Waverest
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              From idea to product.
            </p>
            <div className="flex items-center content-center gap-3 mt-1">
              {[
                { icon: LogoGithub, href: "https://github.com/waverest-official", label: "GitHub" },
                { icon: LogoTelegram, href: "https://t.me/waverest_en", label: "Telegram" },
                { icon: Camera, href: "https://www.instagram.com/_waverest/", label: "Instagram" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  className="w-9 h-9 rounded-lg bg-[#0d1e35] border border-cyan-500/15 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all duration-200"
                >
                  <Icon width={15} height={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
              Navigation
            </h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { to: "/", label: "Home" },
                { to: "/services", label: "Services" },
                { to: "/team", label: "Team" },
                { to: "/contact", label: "Contact" },
              ].map(({ to, label }) => (
                <Link
                  key={to}
                  href={to}
                  className="text-sm text-slate-400 hover:text-cyan-400 transition-colors duration-200 w-fit"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3 max-w-9/10">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
              Get in touch
            </h4>
            <a
              href="mailto:waverest.contact@gmail.com"
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors duration-200"
            >
              <Envelope width={14} height={14} />
              waverest.contact@gmail.com
            </a>
            <div className="text-sm text-slate-500">
              <span className={isLoading ? "text-slate-400" : isAvaliable ? "text-cyan-500" : "text-cyan-600"}>
                <p>{isLoading ? "Loading..." : isAvaliable ? "Available for new projects." : "Currently we're busy for new projects :<"}</p>
              </span>
              We typically respond within 24 hours.
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-cyan-500/8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Waverest. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">Built with React & Next.js</p>
        </div>
      </div>
    </footer>
  );
}

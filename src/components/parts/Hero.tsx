"use client"
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@gravity-ui/icons";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
            {/* Gradient background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-radial from-cyan-500/20 via-blue-600/10 to-transparent rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-gradient-radial from-blue-700/15 to-transparent rounded-full blur-3xl" />
                <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-gradient-radial from-cyan-600/10 to-transparent rounded-full blur-3xl" />
                {/* Grid overlay */}
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "linear-gradient(#06b6d4 1px, transparent 1px), linear-gradient(90deg, #06b6d4 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
                {/* Floating orbs */}
                <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-cyan-400/60 animate-[float_6s_ease-in-out_infinite]" />
                <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-blue-400/50 animate-[float_8s_ease-in-out_infinite_1s]" />
                <div className="absolute bottom-1/4 left-1/2 w-2 h-2 rounded-full bg-cyan-300/40 animate-[float_7s_ease-in-out_infinite_2s]" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
                <div className="max-w-4xl">
                    <Badge className="mb-8">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                        Available for new projects
                    </Badge>

                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-8">
                        We build{" "}
                        <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                            products
                        </span>
                        <br />
                        that ship and scale.
                    </h1>

                    <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mb-10">
                        Waverest is a digital agency crafting high-performance web products with
                        React, Next.js, Figma, and Supabase. From product vision to live
                        deployment — we handle the whole stack.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Button variant="primary" size="lg">
                            Start a project <ArrowRight width={16} height={16} />
                        </Button>
                        <Button variant="ghost" size="lg">
                            See our work
                        </Button>
                    </div>

                    {/* Social proof pill */}
                    <div className="mt-12 flex items-center gap-3">
                        <div className="flex -space-x-2">
                            {["#0891b2", "#1d4ed8", "#0e7490", "#075985"].map((bg, i) => (
                                <div
                                    key={i}
                                    className="w-8 h-8 rounded-full border-2 border-[#070e1a] flex items-center justify-center text-xs font-bold text-white"
                                    style={{ backgroundColor: bg }}
                                >
                                    {["J", "A", "M", "S"][i]}
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-slate-400">
                            Trusted by <span className="text-cyan-400 font-semibold">40+ teams</span> worldwide
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
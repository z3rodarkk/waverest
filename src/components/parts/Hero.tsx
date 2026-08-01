"use client"
import {Badge} from "@/components/ui/Badge";
import {Button} from "@heroui/react";
import {ArrowRight} from "@gravity-ui/icons";
import InteractiveGrid from "@/components/framer/InteractiveGrid";
import {useRouter} from "next/navigation";
import getStatus from "@/lib/helpers/getStatus";
import {useEffect, useState} from "react";

export default function Hero() {
    const router = useRouter();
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
        <section className="relative flex items-center overflow-hidden">
            {/* Gradient background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-radial from-cyan-500/20 via-blue-600/10 to-transparent rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-gradient-radial from-blue-700/15 to-transparent rounded-full blur-3xl" />
                <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-gradient-radial from-cyan-600/10 to-transparent rounded-full blur-3xl" />
                {/* Interactive Grid overlay */}
                <InteractiveGrid
                    lineColor="#06b6d4"
                    opacity={0.04}
                    lineWidth={1}
                    cellSize={60}
                    revealRadius={200}
                    mode="follow"
                />
                {/* Floating orbs */}
                <div className="absolute top-[19%] max-sm:top-[18%] left-1/4 max-sm:left-[24%] w-3 h-3 rounded-full bg-cyan-400/60 animate-[float_6s_ease-in-out_infinite]" />
                <div className="absolute top-[25.5%] max-sm:top-[41%] right-[32%] w-2 h-2 rounded-full bg-blue-400/50 animate-[float_8s_ease-in-out_infinite_1s]" />
                <div className="absolute bottom-[19%] max-sm:bottom-[17%] left-[45%] w-2 h-2 rounded-full bg-cyan-300/40 animate-[float_7s_ease-in-out_infinite_2s]" />
            </div>

            <div className="relative max-w-9/10 mx-auto px-6 py-10 lg:py-15">
                <div>
                    <Badge className="mb-8">
                        <span className={`w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse`} />
                        <p className={isLoading ? "text-slate-300" : isAvaliable ? "text-cyan-500" : "text-cyan-600"}>
                            {isLoading ? "Loading..." : isAvaliable ? "Available 4 u" : "Currently we're busy :<"}
                        </p>
                    </Badge>

                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-8">
                        We build{" "}
                        <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                            gems
                        </span>
                        <br />
                        that shine and scale.
                    </h1>

                    <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mb-10">
                        Waverest is a digital agency crafting high-performance web solutions with
                        React, Next.js, Figma, and Supabase and many other modern tools. From first look to live
                        deployment — we handle all work.
                    </p>

                    <div className="flex flex-wrap flex-row gap-4">
                        <Button
                            variant="primary"
                            onClick={() => router.push("/contact")}
                            className="animate-gradient px-7 py-6 text-lg bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm font-semibold"
                        >
                            <p className={"flex flex-row gap-2 items-center"}>Place an order <ArrowRight /></p>
                        </Button>

                        <Button
                            variant="outline"
                            onClick={() => router.push("/services")}
                            className="w-auto h-auto text-lg bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm font-semibold"
                        >
                            <p>See more</p>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
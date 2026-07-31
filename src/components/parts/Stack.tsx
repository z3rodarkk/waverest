"use client"
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import Image from "next/image";

export default function Stack() {
    const toolkit = ["React", "Next.js", "Figma", "Tailwind", "Payload", "Supabase"];

    function normalizeToolName(toolName: string) {
        let normalizedToolName = toolName.replace(/\./g,' ');
        normalizedToolName = normalizedToolName.replace(/ /g,'');
        normalizedToolName = normalizedToolName.toString().toLowerCase();
        console.log(normalizedToolName);
        return normalizedToolName;
    }

    return (
        <section className="py-24 bg-[#060c16]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <Badge className="mb-4">Our toolkit</Badge>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">
                        Built on the best stack
                    </h2>
                    <p className="mt-4 text-slate-400 max-w-xl mx-auto">
                        We work exclusively with modern, battle-tested tools — so your product
                        stays maintainable and future-proof.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                    {toolkit.map((tech) => (
                        <Card
                            key={tech}
                            className="w-30 p-6 flex flex-col items-center gap-3 text-center group cursor-default"
                        >
                            <div className="transition-transform duration-300 group-hover:scale-110">
                                <Image src={`/${normalizeToolName(tech)}.svg`} alt={tech} width={30} height={30}></Image>
                            </div>
                            <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                                {tech}
                            </span>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
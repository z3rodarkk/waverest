"use client"
import StatusBar from "@/components/ui/StatusBar";
import {Button} from "@heroui/react";
import IteractiveGrid from "@/components/framer/InteractiveGrid";

export default function Hero() {
    return (
        <section className={"heroWrap mt-20 pb-20 relative"}>
            <IteractiveGrid
                width={"100%"}
                height={"100%"}
            />

            <div className={"heroContainer flex flex-col max-w-9/10 mx-auto relative z-10"}>
                <StatusBar/>
                <div className={"text-4xl mt-4 font-semibold"}>
                    <p>We build
                        <b className={"from-cyan-600 to-indigo-500 bg-clip-text bg-linear-to-r text-transparent"}> stuff</b> that ship and scale.
                    </p>
                </div>

                <p className={"mt-3 text-lg max-w-6/10"}>
                    We are a digital agency crafting high-performance web products with React, Next.js, Figma, and Supabase. From product vision to live deployment — we handle the whole stack.
                </p>

                <div className={"hero-buttons mt-5 flex flex-row gap-3 items-center"}>
                    <Button variant={"primary"} size={"lg"} className={"px-5 text-lg text-white animate-gradient"}>Start a project</Button> {/*from-cyan-600 to-blue-500 bg-linear-to-r*/}
                    <Button variant={"tertiary"} size={"lg"} className={"px-5 text-lg"}>Learn more</Button>
                </div>
            </div>
        </section>
    );
}
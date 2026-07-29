"use client"
import Tag from "@/components/ui/Tag";
import StackCard from "@/components/ui/StackCard";

export default function Stack() {
    return (
            <section className={"stackWrap pt-20 flex flex-col justify-center items-center bg-(--accent-foreground)"}>
                <Tag
                    tagText={"our toolkit"}
                />

                <p className={"stackTitle text-4xl font-bold mt-3"}>Built on the best stack</p>
                <p className={"stackDescription opacity-60 max-w-8/10 text-center mt-1"}>We work exclusively with modern, battle-tested tools — so your product stays maintainable and future-proof.</p>

                {/*here for scalability all items could be in some JSON and mapped, even connect DB, but it will be static*/}

                <div className={"stackCardsWrap flex flex-row flex-wrap mt-10 gap-5 relative w-full max-w-9/10"}>
                    <StackCard toolName={"React"}/>
                    <StackCard toolName={"Next.js"}/>
                    <StackCard toolName={"Figma"}/>

                    <StackCard toolName={"Tailwind"}/>
                    <StackCard toolName={"Payload"}/>
                    <StackCard toolName={"Supabase"}/>
                </div>
            </section>
    );
}
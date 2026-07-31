"use client"
import Image from "next/image";

export default function StackCard({toolName}: {toolName: string}) {

    let checkedToolName = toolName.split('.').join("");
    checkedToolName = checkedToolName.toString().toLocaleLowerCase();


    let boxShdwColor = "hover:shadow-cyan-500/30";

    if(checkedToolName === "react") {
        boxShdwColor = "hover:shadow-cyan-500/30";
    }
    else if(checkedToolName === "nextjs" || checkedToolName === "payload") {
        boxShdwColor = "hover:shadow-indigo-200/30";
    }
    else if(checkedToolName === "supabase") {
        boxShdwColor = "hover:shadow-green-500/30";
    }
    else if(checkedToolName === "figma") {
        boxShdwColor = "hover:shadow-orange-500/30";
    }
    else if(checkedToolName === "tailwindcss") {
        boxShdwColor = "hover:shadow-blue-500/30";
    }


    return (
      <div className={`stackCardWrap flex justify-center py-5 bg-card rounded-(--radius) border-border border flex-[0_0_calc(33.333%-0.833rem)] shadow-md ${boxShdwColor} transition duration-300`}>
          <div className={"stackCardContainer flex flex-col justify-center items-center gap-2"}>
              <Image src={`/${checkedToolName}.svg`} width={35} height={20} alt={toolName.toString().toLocaleLowerCase()}/>
              <p>{toolName}</p>
          </div>
      </div>
    );
}
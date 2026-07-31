"use client"

export default function StatusBar() {
    return (
      <div className={"statusBarWrap flex"}>
          <div className={"statusBarContainer flex flex-row items-center gap-2 tracking-wide bg-muted rounded-full px-3 py-1 border-border border text-[0.85rem] border-animate-pulse"}>

              <div className={"statusDot w-1.5 h-1.5 rounded-full bg-accent animate-pulse"}></div>
              <p className={"text-accent font-semibold"}>AVAILABLE FOR NEW PROJECTS</p>

          </div>
      </div>
    );
}
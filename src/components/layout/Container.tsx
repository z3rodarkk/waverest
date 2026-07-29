"use client"

export default function Container({children}: {children: React.ReactNode}) {
    return (
        <div className={"container mx-auto max-w-9/10"}>
            {children}
        </div>
    );
}
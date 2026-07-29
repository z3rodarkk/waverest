"use client"

export default function Tag({tagText}: {tagText: string}) {
    return (
        <div className={"tagWrap flex"}>
            <div className={"tagContainer tag flex flex-row items-center gap-2 tracking-wide bg-(--accent-foreground-deep) rounded-full px-3 py-0.5 border-(--accent-muted) border text-[0.85rem]"}>
                <p className={"uppercase font-bold text-accent"}>{tagText}</p>
            </div>
        </div>
    );
}
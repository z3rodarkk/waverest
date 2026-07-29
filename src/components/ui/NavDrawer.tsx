import type {ComponentType, SVGProps} from "react";
import {Wrench, Comments, Bars} from "@gravity-ui/icons";
import {Button, Drawer} from "@heroui/react";
import Link from "next/link";


export function NavDrawer() {
    const navItems: {icon: ComponentType<SVGProps<SVGSVGElement>>; label: string}[] = [
        {icon: Wrench, label: "Services"},
        {icon: Comments, label: "Contact"},
    ];

    return (
        <Drawer>
            <Button variant="outline">
                <Bars />
            </Button>
            <Drawer.Backdrop>
                <Drawer.Content placement="top">
                    <Drawer.Dialog>
                        <Drawer.CloseTrigger />
                        <Drawer.Header>
                            <Drawer.Heading>Where navigating?</Drawer.Heading>
                        </Drawer.Header>
                        <Drawer.Body>
                            <nav className="flex flex-col gap-1">
                                {navItems.map((item) => (
                                    <Link href={`/${item.label.toLowerCase()}`} key={item.label} className="rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default cursor-pointer" >
                                            <button
                                                key={item.label}
                                                type="button"
                                                className={"flex flex-row items-center gap-2 cursor-pointer"}
                                            >
                                                <item.icon className="size-5 text-muted" />
                                                {item.label}
                                            </button>
                                    </Link>
                                ))}
                            </nav>
                        </Drawer.Body>
                    </Drawer.Dialog>
                </Drawer.Content>
            </Drawer.Backdrop>
        </Drawer>
    );
}
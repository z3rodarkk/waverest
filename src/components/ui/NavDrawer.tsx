import {ComponentType, SVGProps, useState} from "react";
import {Wrench, Comments, Bars, AlmostEqual, House, Persons} from "@gravity-ui/icons";
import {Button, Drawer} from "@heroui/react";
import Link from "next/link";
import {usePathname} from "next/navigation";

export function NavDrawer() {

    type NavItem = {
        icon: ComponentType<SVGProps<SVGSVGElement>>;
        label: string;
        url: string;
    };

    const navItems = [
        {icon: House, label: "Main", url: "/"},
        {icon: Wrench, label: "Services", url: "/services"},
        {icon: Persons, label: "Team", url: "/team"},
        {icon: Comments, label: "Contact", url: "/contact"}
    ] as const

    const [isOpened, setIsOpened] = useState<boolean>(false);
    const pathname = usePathname();

    const handleNavClick = (url: string) => {
        if (pathname === url) {
            setIsOpened(false);
        }
    };

    return (
        <Drawer isOpen={isOpened} onOpenChange={setIsOpened}>
            <Button variant="outline" onClick={() => setIsOpened(true)}>
                <Bars />
            </Button>
            <Drawer.Backdrop variant="blur" isDismissable={true}>
                <Drawer.Content placement="top">
                    <Drawer.Dialog className={"bg-background-secondary"}>
                        <Drawer.CloseTrigger onClick={() => setIsOpened(false)} />
                        <Drawer.Header>
                            <Drawer.Heading className={"text-xl"}>Where navigating?</Drawer.Heading>
                        </Drawer.Header>
                        <Drawer.Body>
                            <nav className="flex flex-col gap-1">
                                {navItems.map((item) => (
                                    <Link href={item.url} key={item.label} className="rounded-xl px-3 py-2.5 text-base text-foreground transition-colors hover:bg-default cursor-pointer" onClick={() => handleNavClick(item.url)}>
                                        <button
                                            key={item.label}
                                            type="button"
                                            className={"flex flex-row items-center gap-2 cursor-pointer"}
                                        >
                                            <item.icon className="size-5 text-cyan-500" />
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
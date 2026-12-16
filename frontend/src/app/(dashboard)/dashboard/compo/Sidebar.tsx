
'use client';

import { CreditCard, LayoutDashboard, Sparkles, X, } from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutBtn from "./LogoutBtn";

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
    const pathname = usePathname();

    const navItems = [
        {
            label: "Dashboard",
            href: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            label: "Plans",
            href: "/dashboard/plans",
            icon: CreditCard,
        },
    ];

    return (
        <>
            {/* Mobile Overlay - Separate from sidebar */}
            <div
                onClick={onClose}
                className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${open
                    ? "visible opacity-100"
                    : "invisible pointer-events-none opacity-0"
                    }`}
            />

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-card transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "-translate-x-full"
                    } lg:translate-x-0`}
            >
                {/* Logo Header */}
                <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5">

                    <Link
                        href="/dashboard"
                        onClick={onClose}
                        className="flex items-center gap-2.5"
                    >
                        <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                            <Sparkles size={20} />
                        </div>

                        <span className="text-lg font-bold tracking-tight text-foreground">
                            Review<span className="text-primary">AI</span>
                        </span>
                    </Link>

                    {/* Mobile Close Button */}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close sidebar"
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted lg:hidden"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">

                    <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Workspace
                    </p>

                    {navItems.map((item) => {
                        const Icon = item.icon;

                        const active =
                            item.href === "/dashboard"
                                ? pathname === item.href
                                : pathname === item.href ||
                                pathname.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onClose}
                                aria-current={active ? "page" : undefined}
                                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${active
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    }`}
                            >
                                <Icon
                                    size={19}
                                    className={
                                        active
                                            ? "text-primary"
                                            : "text-muted-foreground group-hover:text-foreground"
                                    }
                                />

                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Logout */}
                <div className="shrink-0 border-t border-border p-3">
                    <LogoutBtn
                        name="Logout"
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive transition hover:bg-destructive/10"
                    />
                </div>
            </aside>
        </>
    );
}

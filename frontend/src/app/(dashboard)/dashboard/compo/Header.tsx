'use client'
import { Bell, ChevronDown, Menu, UserRound } from "lucide-react";
import LogoutBtn from "./LogoutBtn";
import ToggleMode from "@/app/(marketing)/compo/ui/ToggleMode";
import Link from "next/link";
import Image from "next/image";

interface dashProps {
    user: { full_name: string, email: string , logo: string | null | undefined,name:string },
    plan: { name: string },
    onMenuClick?: () => void
}
export default function Header({ user, plan, onMenuClick }: dashProps) {
 

    return (
        <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">

            <div className="flex min-w-0 items-center gap-3">

                <button
                    onClick={onMenuClick}
                    className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground lg:hidden"
                    aria-label="Open sidebar"
                >
                    <Menu size={21} />
                </button>

                <div className="flex min-w-0 items-center gap-2 text-sm">
                    {/* <span className="hidden text-muted-foreground sm:inline">
                        Workspace
                    </span>
                    <span className="hidden text-muted-foreground sm:inline">/</span> */}
                    <span className="truncate font-semibold text-foreground">
                        Dashboard
                    </span>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                <button
                    className="relative flex size-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground"
                    aria-label="Notifications"
                >
                    <Bell size={19} />
                    <span className="absolute right-2 top-2 size-2 rounded-full bg-primary ring-2 ring-background" />
                </button>

                <ToggleMode />

                <div className="hidden h-7 w-px bg-border sm:block" />

                <Link href='/dashboard/profile' className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-muted">

                    <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                        {
                            user?.logo ? <Image src={user.logo} width='50' height='50' alt={user.name} className="w-full h-auto rounded-full" />
                            :<UserRound size={19} /> 
                        }
                        
                    </div>

                    <div className="hidden text-left sm:block">
                        <p className="text-sm font-semibold text-foreground">
                            {user?.full_name ? user?.full_name : "User"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {`${plan.name} Plan`}
                        </p>
                    </div>

                    <ChevronDown
                        size={15}
                        className="hidden text-muted-foreground sm:block"
                    />
                </Link>


            </div>
        </header>
    )
}

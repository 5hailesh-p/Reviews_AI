
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string | number;
    description?: string;
    icon: LucideIcon;
    iconColor?: string;
}

export default function StatCard({
    title,
    value,
    description,
    icon: Icon,
    iconColor = "text-primary",
}: StatCardProps) {
    return (
        <div className="rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-sm">
            <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-muted-foreground">
                    {title}
                </p>

                <div className={`flex size-10 items-center justify-center rounded-xl bg-muted ${iconColor}`}>
                    <Icon size={20} />
                </div>
            </div>

            <div className="mt-4">
                <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {value}
                </h3>

                {description && (
                    <p className="mt-1 text-xs text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

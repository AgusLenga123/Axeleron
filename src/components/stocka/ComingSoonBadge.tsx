import { cn } from "@/lib/utils";

/** Badge "Próximamente" para funcionalidades en desarrollo. */
export function ComingSoonBadge({ className }: { className?: string }) {
    return (
        <span
            className={cn(
                "inline-flex items-center whitespace-nowrap rounded-full bg-amber-300/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300",
                className
            )}
        >
            Próximamente
        </span>
    );
}

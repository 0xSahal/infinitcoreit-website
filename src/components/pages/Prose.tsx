import { cn } from "@/lib/utils";

/** Long-form body copy for about, blog, and legal pages. */
export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl space-y-5 text-[1.0625rem] leading-relaxed text-text-secondary",
        "[&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-[1.5rem] [&_h2]:font-bold [&_h2]:text-text-primary",
        "[&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-[1.25rem] [&_h3]:font-semibold [&_h3]:text-text-primary",
        "[&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5",
        "[&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5",
        "[&_a]:font-medium [&_a]:text-accent [&_a]:underline-offset-4 hover:[&_a]:underline",
        "[&_strong]:font-semibold [&_strong]:text-text-primary",
        className,
      )}
    >
      {children}
    </div>
  );
}

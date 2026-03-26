import { cn } from "@/lib/utils";

type SectionShellProps = {
  id: string;
  className?: string;
  children: React.ReactNode;
};

export function SectionShell({ id, className, children }: SectionShellProps) {
  return (
    <section id={id} className={cn("scroll-mt-24 px-4 py-16 md:py-24", className)}>
      <div className="container">{children}</div>
    </section>
  );
}

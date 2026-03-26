import { Badge } from "@/components/ui/badge";

type SectionHeaderProps = {
  kicker: string;
  title: string;
  description: string;
};

export function SectionHeader({ kicker, title, description }: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-9 max-w-3xl text-center">
      <Badge variant="secondary" className="mb-4">
        {kicker}
      </Badge>
      <h2 className="font-heading text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
      <p className="mt-4 text-balance text-base text-muted-foreground md:text-lg">{description}</p>
    </div>
  );
}

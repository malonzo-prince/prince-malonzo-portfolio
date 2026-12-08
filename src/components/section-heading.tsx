import { cn } from "@/lib/utils";

export function SectionHeading({
  label,
  title,
  description,
  id,
  className,
}: {
  label: string;
  title: React.ReactNode;
  description?: string;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("section-heading", className)}>
      <p className="eyebrow">{label}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

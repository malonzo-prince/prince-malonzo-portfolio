import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  description,
  id,
  className,
}: {
  title: React.ReactNode;
  description?: string;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("section-heading", className)}>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

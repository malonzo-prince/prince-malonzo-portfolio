import {
  Bot,
  Cloud,
  Code2,
  Database,
  FlaskConical,
  LayoutTemplate,
  Network,
  Server,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { skillGroups } from "@/content/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const layout: Record<string, { icon: LucideIcon; span: number }> = {
  Languages: { icon: Code2, span: 2 },
  "Frontend & mobile": { icon: LayoutTemplate, span: 4 },
  "Backend & APIs": { icon: Server, span: 2 },
  "QA & test automation": { icon: FlaskConical, span: 4 },
  "Databases & services": { icon: Database, span: 3 },
  "Authentication & access": { icon: ShieldCheck, span: 3 },
  "Cloud & DevOps": { icon: Cloud, span: 2 },
  "AI-assisted development": { icon: Bot, span: 2 },
  "Architecture & tools": { icon: Network, span: 2 },
};

export function Skills() {
  return (
    <section id="skills" className="section section-tinted" aria-labelledby="skills-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="skills-title"
            label="Skills"
            title="Tools I work with"
            description="Languages, frameworks, and services I use from first prototype to deployment."
          />
        </Reveal>
        <Reveal className="skills-grid">
          {skillGroups.map((group) => {
            const { icon: Icon, span } = layout[group.name] ?? { icon: Code2, span: 2 };
            return (
              <div
                className="skill-group bento-card"
                key={group.name}
                style={{ "--span": span } as React.CSSProperties}
              >
                <div className="skill-group-title">
                  <span className="skill-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <h3>{group.name}</h3>
                  <span className="skill-count" aria-hidden="true">
                    {group.skills.length}
                  </span>
                </div>
                <ul className="chips">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

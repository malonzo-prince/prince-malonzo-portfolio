import Image from "next/image";
import { Award, BadgeCheck } from "lucide-react";
import { certifications, education } from "@/content/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Credentials() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="education-title"
            label="Education"
            title="Education & certifications"
          />
        </Reveal>
        <div className="credentials-grid">
          <Reveal className="card education-card">
            <div className="education-school">
              <Image
                src="/images/national-university-logo.webp"
                alt="National University Philippines logo"
                width={40}
                height={48}
              />
              <div>
                <h3>{education.school}</h3>
                <p>{education.location}</p>
              </div>
            </div>
            <p className="education-degree">{education.degree}</p>
            <p className="muted">{education.specialization}</p>
            <div className="education-meta">
              <span className="badge badge-accent">
                <Award size={14} aria-hidden="true" />
                {education.award}
              </span>
              <span className="muted">{education.period}</span>
            </div>
          </Reveal>
          <Reveal className="cert-list">
            {certifications.map((certification) => (
              <article className="card cert" key={certification.title}>
                <BadgeCheck className="cert-icon" size={22} strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <h3>{certification.title}</h3>
                  <p className="muted">
                    {certification.issuer} · <time dateTime="2026-04">{certification.date}</time>
                  </p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

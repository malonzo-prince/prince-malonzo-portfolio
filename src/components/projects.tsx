import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Github } from "@/components/brand-icons";
import { profile, projects } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section-top">
          <SectionHeading
            id="projects-title"
            label="Work"
            title="Featured project"
            description="A published web and mobile application, live on its own domain."
          />
          <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">
            <Github size={16} />
            More on GitHub
            <ArrowUpRight size={15} />
          </a>
        </Reveal>
        {projects.map((project) => (
          <Reveal key={project.id} className="project">
            <article aria-labelledby={`${project.id}-title`}>
              <a
                className="project-media"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
              >
                <span className="browser-bar">
                  <i />
                  <i />
                  <i />
                </span>
                <Image
                  src={project.image}
                  alt=""
                  width={1440}
                  height={900}
                  sizes="(max-width: 900px) 100vw, 640px"
                />
              </a>
              <div className="project-body">
                <p className="project-platforms">
                  {project.platforms.join(" & ")} application <span aria-hidden="true">·</span> Live
                </p>
                <h3 id={`${project.id}-title`}>
                  {project.name}
                  <span> — {project.tagline}</span>
                </h3>
                <p>{project.description}</p>
                <ul className="project-features">
                  {project.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <ul className="chips" aria-label="Technology stack">
                  {project.stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <div className="project-actions">
                  {project.liveUrl && (
                    <Button asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        Visit live site
                        <ArrowUpRight size={16} />
                      </a>
                    </Button>
                  )}
                  {project.repository && (
                    <Button asChild variant="outline">
                      <a href={project.repository} target="_blank" rel="noopener noreferrer">
                        <Github size={16} />
                        Source code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

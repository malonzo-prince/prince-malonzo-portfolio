import Image from "next/image";
import { ArrowUpRight, Check, Smartphone } from "lucide-react";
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
            title="Featured projects"
            description="Published web applications, each with a companion mobile app."
          />
          <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">
            <Github size={16} />
            More on GitHub
            <ArrowUpRight size={15} />
          </a>
        </Reveal>
        <div className="project-list">
          {projects.map((project, index) => (
            <Reveal key={project.id} className={`project${index % 2 === 1 ? " is-reversed" : ""}`}>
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
                    width={1896}
                    height={911}
                    sizes="(max-width: 1000px) 100vw, 600px"
                  />
                </a>
                <div className="project-body">
                  <p className="project-platforms">
                    {project.platforms.join(" & ")} application <span aria-hidden="true">·</span>{" "}
                    Live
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
                  {project.stack.length > 0 && (
                    <ul className="chips" aria-label="Technology stack">
                      {project.stack.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  )}
                  <div className="project-actions">
                    {project.liveUrl && (
                      <Button asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          Visit live site
                          <ArrowUpRight size={16} />
                        </a>
                      </Button>
                    )}
                    {project.mobileOnRequest && (
                      <Button asChild variant="outline">
                        <a href="#contact" aria-label={`Request mobile app for ${project.name}`}>
                          <Smartphone size={16} />
                          Request mobile app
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
                  {project.mobileOnRequest && (
                    <p className="project-mobile-note">
                      The mobile app isn’t public. Send a request and I’ll share access.
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "@/components/brand-icons";
import { highlights, profile } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <Reveal className="hero-copy">
            <a href="#contact" className="availability">
              <span className="status-dot" aria-hidden="true" />
              {profile.availability}
            </a>
            <h1 id="hero-title">
              Prince Barachiel Malonzo<span className="accent">.</span>
            </h1>
            <p className="hero-role">
              {profile.roles.map((role, index) => (
                <span key={role}>
                  {index > 0 && (
                    <>
                      <span className="sr-only">, </span>
                      <span className="hero-role-sep" aria-hidden="true">
                        |
                      </span>
                    </>
                  )}
                  {role}
                </span>
              ))}
            </p>
            <p className="hero-summary">{profile.summary}</p>
            <div className="hero-actions">
              <Button asChild size="lg">
                <a href="#projects">
                  View my work
                  <ArrowRight size={17} />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={profile.resume} download>
                  <Download size={17} />
                  Download resume
                </a>
              </Button>
            </div>
            <ul className="hero-links" aria-label="Contact links">
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <Github size={16} />
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>
                  <Mail size={16} />
                  Email
                </a>
              </li>
              <li className="hero-location">
                <MapPin size={16} />
                {profile.location}
              </li>
            </ul>
          </Reveal>
          <Reveal className="hero-portrait" delay={0.08}>
            <div className="portrait-frame">
              <Image
                src="/images/prince-malonzo.png"
                alt="Prince Barachiel Malonzo"
                width={240}
                height={240}
                sizes="240px"
                priority
                className="portrait-image"
              />
            </div>
            <div className="portrait-card">
              <span className="portrait-card-label">Currently</span>
              <strong>Junior Full Stack Developer</strong>
              <span>Microgenesis Business Systems</span>
            </div>
          </Reveal>
        </div>
        <Reveal className="highlights" delay={0.12}>
          <dl>
            {highlights.map((item) => (
              <div key={item.value}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "@/components/brand-icons";
import { profile } from "@/content/portfolio";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const channels = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "Prince Barachiel Malonzo", href: profile.linkedin },
  { icon: Github, label: "GitHub", value: `@${profile.githubUsername}`, href: profile.github },
];

export function Contact() {
  return (
    <section id="contact" className="section section-tinted" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <Reveal className="contact-intro">
          <SectionHeading
            id="contact-title"
            label="Contact"
            title="Let’s work together"
            description="I’m open to freelance web and mobile projects. Send a message about your project, a role, or a question, and I’ll get back to you."
          />
          <ul className="channels">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="channel-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="channel-label">{label}</span>
                    <span className="channel-value">{value}</span>
                  </span>
                  <ArrowUpRight size={16} className="channel-arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li className="channel-static">
              <span className="channel-icon" aria-hidden="true">
                <MapPin size={18} />
              </span>
              <span>
                <span className="channel-label">Location</span>
                <span className="channel-value">{profile.location} · GMT+8</span>
              </span>
            </li>
          </ul>
        </Reveal>
        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

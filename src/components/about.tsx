import { FlaskConical, Layers, Plug } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const focus = [
  {
    icon: Layers,
    title: "Web & mobile apps",
    text: "Frontend and backend features with React, Next.js, Node.js, and Flutter, from internal systems to client applications.",
  },
  {
    icon: Plug,
    title: "APIs & integrations",
    text: "REST APIs, third-party services, SSO and OAuth sign-in, and the databases behind them.",
  },
  {
    icon: FlaskConical,
    title: "Testing & quality",
    text: "Playwright end-to-end automation, regression and integration testing, and clear defect reports.",
  },
];

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <Reveal>
          <SectionHeading
            id="about-title"
            label="About"
            title="I build software and make sure it works."
          />
        </Reveal>
        <Reveal className="about-copy bento-card">
          <p>
            I’m Prince, a full-stack developer based in Manila. I graduated magna cum laude from
            National University – Mall of Asia with a BS in Information Technology, specializing in
            mobile and web applications.
          </p>
          <p>
            At Microgenesis Business Systems I went from an 800-hour internship, where I led a team
            of 17 interns, to a full-time developer role building features, integrating APIs, and
            automating tests. I also take on freelance work for small businesses and capstone
            projects.
          </p>
        </Reveal>
        <Reveal className="focus-wrap">
          <ul className="focus-grid">
            {focus.map(({ icon: Icon, title, text }) => (
              <li key={title} className="focus-card">
                <span className="focus-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

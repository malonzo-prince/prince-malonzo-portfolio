import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <Reveal>
          <SectionHeading id="about-title" title="About" />
        </Reveal>
        <Reveal className="about-copy">
          <p>
            I studied IT at National University – Mall of Asia, specializing in mobile and web
            applications, and graduated magna cum laude in 2026.
          </p>
          <p>
            I started at Microgenesis Business Systems as an intern, building and testing web
            applications and leading a team of 17 interns. After 800 hours I joined full-time as a
            junior developer. My work there covers frontend and backend features, API integrations,
            Playwright end-to-end tests, and manual regression and integration testing.
          </p>
          <p>
            I also freelance, building websites and web apps for small businesses and capstone
            teams.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

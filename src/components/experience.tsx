import { experience } from "@/content/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section id="experience" className="section section-tinted" aria-labelledby="experience-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="experience-title"
            label="Experience"
            title="Where I’ve worked"
            description="From internship to full-time development, plus freelance work for small businesses."
          />
        </Reveal>
        <div className="experience-list">
          {experience.map((company) => (
            <Reveal key={company.company} className="company">
              <h3 className="company-name">{company.company}</h3>
              <ol className="roles">
                {company.roles.map((role) => (
                  <li className="role" key={role.title}>
                    <div className="role-header">
                      <div>
                        <h4>{role.title}</h4>
                        <span className="badge">{role.type}</span>
                      </div>
                      <time dateTime={role.dateTime} className="role-period">
                        {role.period}
                      </time>
                    </div>
                    <ul className="role-details">
                      {role.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

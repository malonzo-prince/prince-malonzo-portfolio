import { ArrowUpRight } from "lucide-react";
import { Github } from "@/components/brand-icons";
import { profile } from "@/content/portfolio";
import type { ContributionCalendar } from "@/lib/github-calendar";
import { GitHubGraph } from "@/components/github-graph";
import { Reveal } from "@/components/reveal";

export function GitHubActivity({ calendar }: { calendar: ContributionCalendar | null }) {
  return (
    <section id="github" className="section section-tight" aria-labelledby="github-title">
      <div className="container">
        <Reveal className="card github-card">
          <div className="github-header">
            <div>
              <p className="eyebrow">
                <Github size={14} /> GitHub
              </p>
              <h2 id="github-title">
                {calendar
                  ? `${calendar.total.toLocaleString()} contributions in the last year`
                  : "Recent activity"}
              </h2>
            </div>
            <a
              className="text-link"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              @{profile.githubUsername}
              <ArrowUpRight size={15} />
            </a>
          </div>
          {calendar ? (
            <GitHubGraph calendar={calendar} />
          ) : (
            <p className="muted">
              The activity calendar isn’t available right now.{" "}
              <a
                href={profile.github}
                className="inline-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                See it on GitHub
              </a>
              .
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

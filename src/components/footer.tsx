import { ArrowUp } from "lucide-react";
import { navigation, profile } from "@/content/portfolio";
import { Brand, ThemeToggle } from "@/components/header";

export function Footer() {
  const year = new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Asia/Manila" }).format(
    new Date(),
  );
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Brand />
        <nav aria-label="Footer navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href={profile.resume} download>
            Resume
          </a>
        </nav>
        <div className="footer-actions">
          <ThemeToggle />
          <a href="#home" className="back-to-top">
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} Prince Barachiel Malonzo · Manila, Philippines</p>
      </div>
    </footer>
  );
}

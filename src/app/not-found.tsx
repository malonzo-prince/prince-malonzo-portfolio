import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404</span>
      <h1>
        Page not found<span className="accent">.</span>
      </h1>
      <p>The page you’re looking for doesn’t exist or has moved.</p>
      <Button asChild>
        <Link href="/">
          Back to the portfolio
          <ArrowUpRight size={18} />
        </Link>
      </Button>
    </main>
  );
}

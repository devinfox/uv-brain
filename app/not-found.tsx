import Link from "next/link";
import { PageHero } from "@/components/site/Blocks";

export default function NotFound() {
  return (
    <PageHero eyebrow="Page not found" title="We couldn’t find that page.">
      <p>It may have moved. Try the home page instead.</p>
      <p>
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
      </p>
    </PageHero>
  );
}

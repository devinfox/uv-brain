import type { Metadata } from "next";
import { PageHero } from "@/components/site/Blocks";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the UVBrain website.",
};

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Website terms of use">
        <p>Last updated December 18, 2026</p>
      </PageHero>

      <section className="band band-tight">
        <div className="shell narrow prose legal">
          <p>
            These terms cover your use of the UVBrain website at uvbrain.com. The
            UVBrain learning app will have its own terms, which families will agree
            to when they create an account.
          </p>

          <h2>Using this website</h2>
          <p>
            You’re welcome to browse the site and try the sample questions for
            personal, non-commercial use. Please don’t try to disrupt the site,
            access it in ways it isn’t designed for, or copy it in bulk.
          </p>

          <h2>Our content</h2>
          <p>
            The UVBrain name, logo, text, sample questions and designs on this site
            belong to UVBrain. You may not reuse them without our written
            permission.
          </p>

          <h2>Information on this site</h2>
          <p>
            We describe our product as accurately as we can, but features and
            availability may change as UVBrain develops. The sample questions are
            for illustration and are not an assessment of any child’s abilities.
          </p>

          <h2>No warranty</h2>
          <p>
            This website is provided “as is.” To the extent the law allows, UVBrain
            is not liable for any loss that comes from using it.
          </p>

          <h2>Changes and contact</h2>
          <p>
            We may update these terms and will change the date above when we do.
            Questions? Email{" "}
            <a className="text-link inline" href="mailto:info@uvbrain.com">info@uvbrain.com</a>.
          </p>
        </div>
      </section>
    </>
  );
}

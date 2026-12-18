import type { Metadata } from "next";
import { PageHero } from "@/components/site/Blocks";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How the UVBrain website handles information.",
};

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Website privacy notice">
        <p>Last updated December 18, 2026</p>
      </PageHero>

      <section className="band band-tight">
        <div className="shell narrow prose legal">
          <p>
            This notice explains how the UVBrain website at uvbrain.com handles
            information. The UVBrain learning platform will be covered by separate privacy
            terms agreed with each institution that uses it.
          </p>

          <h2>What this website collects</h2>
          <p>
            This website has no accounts, sign-up forms, advertising or analytics,
            and it does not set tracking cookies. You can browse every page without
            telling us who you are.
          </p>

          <h2>Sample questions</h2>
          <p>
            The practice questions on our home page run entirely in your browser.
            Your answers are not saved or sent to us, and they disappear when you
            leave or reload the page.
          </p>

          <h2>When you email us</h2>
          <p>
            Our contact links open your own email app. If you send us a message, we
            receive your email address and whatever you choose to include. We use
            it only to reply and to follow up on your request, and we don’t sell
            it.
          </p>

          <h2>Hosting</h2>
          <p>
            Like most websites, our hosting provider may automatically record basic
            technical information, such as IP addresses and the pages requested, to
            deliver the site and keep it secure.
          </p>

          <h2>Children</h2>
          <p>
            This website is meant for educators, administrators and other adults. It does
            not ask children for personal information. If you believe a child has
            emailed us, contact us and we will delete the message.
          </p>

          <h2>Changes and contact</h2>
          <p>
            If we change how this website handles information, we will update this
            page and its date. Questions? Email{" "}
            <a className="text-link inline" href="mailto:info@uvbrain.com">info@uvbrain.com</a>.
          </p>
        </div>
      </section>
    </>
  );
}

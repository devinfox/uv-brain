import { FractionQuestion } from "@/components/FractionQuestion";
import { Logo } from "@/components/ui/Logo";
import { PageContainer, Stack } from "@/components/ui/PageLayout";

const email = "info@uvbrain.com";

export default function Home() {
  return (
    <PageContainer className="site">
      <header className="masthead">
        <Logo size={36} />
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="title">
          <div className="intro">
            <p className="eyebrow">K–8 math &amp; reading</p>
            <h1 id="title" className="font-display">
              Know what to practice <span className="text-brand">before test day.</span>
            </h1>
            <p>
              UVBrain develops online learning software for families. Short lessons
              and practice quizzes help students review tricky skills and see what
              to work on next.
            </p>
          </div>
          <FractionQuestion />
        </section>

        <div className="information">
          <section id="about" className="ui-section">
            <Stack gap="compact">
              <h2>About UVBrain</h2>
              <p>
                We make at-home practice easier to plan. Students can work on one
                skill at a time, from comparing fractions to finding the main idea
                in a story. Parents can review completed work with their child.
              </p>
            </Stack>
          </section>
          <section id="contact" className="ui-section">
            <Stack gap="compact">
              <h2>Contact</h2>
              <p>
                Parents, tutors and partners can reach the UVBrain team with
                questions about the platform and availability.
              </p>
              <a className="email" href={`mailto:${email}`}>{email}</a>
            </Stack>
          </section>
        </div>
      </main>

      <footer>
        <span>© UVBrain</span>
        <details>
          <summary>Sample privacy</summary>
          <p>
            The question runs in your browser. Your answer stays on this page
            and disappears when you reload it. No account is needed.
          </p>
        </details>
      </footer>
    </PageContainer>
  );
}

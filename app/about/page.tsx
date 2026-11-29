import Image from "next/image";
import Link from "next/link";
import Journey from "./journey";
import "../inside.css";
import "./profile.css";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="inside">
      <section className="about-profile" aria-labelledby="profile-name">
        <div className="about-copy">
          <p className="about-role">Full-stack &amp; mobile developer</p>
          <h1 id="profile-name">Jatin <em>Sharma</em></h1>
          <p className="about-lead">I build web and mobile apps from my home base in Punjab, India.</p>
          <p className="about-bio">
            My work ranges from helping riders find their next motorcycle trip to
            helping HR teams answer payroll questions with AI. I work on both sides
            of the screen, from the interface people use to the APIs behind it.
          </p>
          <div className="about-links">
            <Link className="button button-blue" href="/work">Explore my work</Link>
            <a href="#journey">Experience &amp; education</a>
          </div>
        </div>
        <Image className="about-photo" src="/portfolio/jatin-studio.webp"
          width={640} height={640} sizes="(max-width: 720px) 144px, 276px"
          alt="Portrait of Jatin Sharma" priority />
      </section>
      <Journey />
    </main>
  );
}

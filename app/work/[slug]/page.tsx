import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../portfolio-data";
import { WorkTile } from "../inner-components";
import "../../inside.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return { title: `${project.name}`, description: project.description };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <main className="inside">
      <header className="ip-intro ip-inset">
        <Link className="ip-inline-link" href="/work">
          Back to work
        </Link>
        <div className="ip-intro-row">
          <div>
            <h1>{project.name}</h1>
            <p className="ip-case-summary">{project.description}</p>
          </div>
          <div className="ip-intro-copy">
            <p className="ip-kicker">{project.category}</p>
            <p>{project.tags.join(" · ")}</p>
            <a
              className="button button-blue"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              {project.url.includes("play.google")
                ? "View on Google Play"
                : "Visit website"}
            </a>
          </div>
        </div>
      </header>
      <figure className="ip-case-cover">
        <Image
          src={project.image}
          alt={`${project.name} interface`}
          width={1920}
          height={1080}
          sizes="100vw"
          priority
        />
      </figure>
      <section className="ip-inset ip-case-tools">
        <h2>
          Technology &amp; <em>capabilities.</em>
        </h2>
        <ul>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </section>
      <section className="ip-inset ip-case-tools">
        <h2>
          Project <em>highlights.</em>
        </h2>
        <ul>
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      {project.gallery.map((src) => (
        <figure key={src} className="ip-case-cover">
          <Image
            src={src}
            alt={project.name + " additional view"}
            width={1920}
            height={1100}
            sizes="100vw"
          />
        </figure>
      ))}
      <section className="ip-inset ip-next">
        <h2 className="ip-kicker">Next project</h2>
        <WorkTile project={next} />
      </section>
    </main>
  );
}

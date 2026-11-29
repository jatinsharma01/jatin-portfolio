import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { projects } from "../portfolio-data";

export function Introduction({
  label,
  title,
  children,
}: {
  label: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <header className="ip-intro ip-inset">
      <p className="ip-kicker">{label}</p>
      <div className="ip-intro-row">
        <h1>{title}</h1>
        <div className="ip-intro-copy">{children}</div>
      </div>
    </header>
  );
}

export function WorkTile({
  project,
  priority = false,
}: {
  project: (typeof projects)[number];
  priority?: boolean;
}) {
  return (
    <Link className="ip-tile" href={`/work/${project.slug}`}>
      <div className="ip-tile-picture">
        <Image
          src={project.image}
          alt={`${project.name} project screenshot`}
          fill
          sizes="(max-width: 800px) 100vw, 68vw"
          priority={priority}
        />
        <span className="ip-view">View project</span>
        <div className="ip-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className="ip-tile-caption">
        <h3>{project.name}</h3>
        <span>{project.category}</span>
      </div>
    </Link>
  );
}

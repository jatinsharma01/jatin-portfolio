"use client";

import { useState } from "react";
import { projects } from "../portfolio-data";
import { WorkTile } from "./inner-components";

const groups = [
  "All",
  "Web development",
  "Mobile apps",
  "AI",
  "Desktop",
] as const;
type Group = (typeof groups)[number];

function matches(project: (typeof projects)[number], group: Group) {
  switch (group) {
    case "Web development":
      return (
        !project.url.includes("play.google") || project.tags.includes("Next.js")
      );
    case "Mobile apps":
      return (
        project.tags.includes("React Native") ||
        project.tags.includes("Android")
      );
    case "AI":
      return project.tags.some((tag) => /AI|LLM|RAG/.test(tag));
    case "Desktop":
      return project.tags.includes("Tauri");
    default:
      return true;
  }
}

export default function ProjectFilter() {
  const [group, setGroup] = useState<Group>("All");
  const visible = projects.filter((project) => matches(project, group));
  return (
    <section className="ip-inset ip-archive" aria-label="Project archive">
      <div className="ip-filterbar">
        <div className="ip-filters">
          {groups.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === group}
              onClick={() => setGroup(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="ip-kicker" aria-live="polite">
          {visible.length} {visible.length === 1 ? "project" : "projects"} shown
        </p>
      </div>
      <div className="ip-gallery" key={group}>
        {visible.map((project, i) => (
          <WorkTile key={project.slug} project={project} priority={i === 0} />
        ))}
      </div>
    </section>
  );
}

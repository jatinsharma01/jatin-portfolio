"use client";

import { useEffect, useRef, useState } from "react";
import { experience, education } from "../portfolio-data";

const timeline = [
  ...experience.map((job) => ({
    period: job.period,
    title: job.company,
    subtitle: job.role,
    detail: job.description,
    location: job.location,
    achievements: job.achievements,
    tools: job.tools,
  })),
  ...education.map((item) => ({
    period: item.period,
    title: item.school,
    subtitle: item.degree,
    detail: item.detail,
    location: "Education",
    achievements: [],
    tools: [],
  })),
].sort(
  (a, b) =>
    Date.parse(a.period.split(" – ")[0]) - Date.parse(b.period.split(" – ")[0]),
);

export default function Journey() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!list.current) return;
    const items = Array.from(list.current.children);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.filter((entry) => entry.isIntersecting).at(-1);
        if (current) setActive(items.indexOf(current.target));
      },
      { rootMargin: "-15% 0px -50% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="ip-inset ip-journey" id="journey">
      <header>
        <p className="ip-kicker">Education &amp; experience</p>
        <h2>
          Along
          <br />
          <em>the way.</em>
        </h2>
        <p className="ip-year" aria-hidden="true">
          {timeline[active].period.match(/\d{4}/)?.[0]}
        </p>
      </header>
      <ol ref={list}>
        {timeline.map((item, index) => (
          <li key={item.title} data-reached={active >= index}>
            <p className="ip-kicker">
              {item.period} <span> / {item.location}</span>
            </p>
            <h3>{item.title}</h3>
            <p>{item.subtitle}</p>
            <p>{item.detail}</p>
            {item.achievements.length > 0 && (
              <details>
                <summary>Role details</summary>
                <ul>
                  {item.achievements.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <p>{item.tools.join(" · ")}</p>
              </details>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

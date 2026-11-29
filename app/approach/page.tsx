import type { CSSProperties } from "react";
import Image from "next/image";
import iconMap from "./tech-icons.json";
import Link from "next/link";
import { projects, skills, stack } from "../portfolio-data";
import { Introduction, WorkTile } from "../work/inner-components";
import "../inside.css";
import "./approach.css";

export const metadata = { title: "Approach" };

const icons: Record<string, string> = iconMap;

function TechList({ tools }: { tools: string[] }) {
  return (
    <ul className="approach-tech-list">
      {tools.map((tool) => (
        <li key={tool}>
          {icons[tool] && (
            <Image
              src={`/tech/${icons[tool]}.svg`}
              width={21}
              height={21}
              alt=""
            />
          )}
          {tool}
        </li>
      ))}
    </ul>
  );
}

const process = [
  {
    title: "Define the brief",
    description:
      "We walk through what your customers need to do and where they get stuck. Together we agree on the scope, priorities and milestones for the first release.",
    outcome: "Agreed scope, priorities and milestones",
    icon: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3" /></>,
  },
  {
    title: "Review a prototype",
    description:
      "I map the main user journey and share a prototype. You can try the flow and flag missing steps before I build it.",
    outcome: "A clickable prototype of the main journey",
    icon: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
  },
  {
    title: "Build and refine",
    description:
      "I share working features as they’re ready. We review them against the brief and decide which feedback belongs in this release.",
    outcome: "Working features to review as they land",
    icon: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  },
  {
    title: "Launch and hand over",
    description:
      "I test the key journeys with you, deploy the release and walk your team through running it. We leave with setup notes and a list of follow-up work.",
    outcome: "A live release, setup notes and next steps",
    icon: <><path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Z" /><path d="m10 13 4.5-4.5" /></>,
  },
];

const services = [
  {
    id: "web",
    title: "Web development",
    project: "the-pant-project",
    summary:
      "I build responsive websites, business dashboards, and e-commerce platforms with React and Next.js. I connect the interface to the APIs, payment systems and databases it needs.",
    tasks: [
      "Responsive web applications",
      "Payment and authentication integrations",
      "Performance and SEO",
    ],
  },
  {
    id: "mobile",
    title: "Mobile development",
    project: "dance-match-maker-app",
    summary:
      "I develop cross-platform apps with React Native and Expo for Android and iOS, including location-aware features, real-time messaging, and offline access.",
    tasks: [
      "Cross-platform interfaces",
      "Push notifications and deep linking",
      "Real-time data and offline support",
    ],
  },
  {
    id: "ai",
    title: "AI integration",
    project: "payroll-robot",
    summary:
      "I integrate language models into the tools people already use, from HR chatbots and automated email replies to payroll workflows.",
    tasks: [
      "Conversational assistants",
      "Workflow automation",
      "LLM and API integration",
    ],
  },
];

export default function ApproachPage() {
  return (
    <main className="inside">
      <Introduction
        label="My approach"
        title={
          <>
            Working
            <br />
            <em>with me.</em>
          </>
        }
      >
        <p>
          I work with teams on full-stack web platforms, mobile apps and AI
          integrations. Here’s how that comes together in my projects.
        </p>
        <Link className="ip-inline-link" href="/contact">
          Start a project
        </Link>
      </Introduction>
      <section className="ip-inset approach-process">
        <header className="process-head">
          <p className="ip-kicker">How it works</p>
          <h2>
            How I work <em>with clients.</em>
          </h2>
          <p className="process-lede">
            Four clear steps from the first conversation to launch. You see
            real progress at every stage and decide what goes into each release.
          </p>
        </header>
        <ol className="process-steps">
          {process.map((step, i) => (
            <li
              key={step.title}
              className="approach-step"
              style={{ "--progress": `${((i + 1) / process.length) * 100}%` } as CSSProperties}
            >
              <div className="step-top">
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {step.icon}
                </svg>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <p className="step-outcome">
                <span>You get</span>
                {step.outcome}
              </p>
            </li>
          ))}
        </ol>
      </section>
      <nav
        className="ip-inset ip-service-index"
        aria-label="Areas of expertise"
      >
        {services.map((item, i) => (
          <a href={`#${item.id}`} key={item.id}>
            <span>0{i + 1}</span>
            {item.title}
          </a>
        ))}
      </nav>
      <div className="ip-services">
        {services.map((item, i) => {
          const project = projects.find((p) => p.slug === item.project)!;
          return (
            <section key={item.id} id={item.id} className="ip-service ip-inset">
              <header>
                <p className="ip-kicker">
                  0{i + 1} / {item.title}
                </p>
                <h2>
                  {item.title.split(" ")[0]}{" "}
                  <em>{item.title.split(" ").slice(1).join(" ")}</em>
                </h2>
              </header>
              <div className="ip-service-example">
                <WorkTile project={project} />
              </div>
              <div className="ip-service-description">
                <p>{item.summary}</p>
                <ul>
                  {item.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
                <Link className="button" href="/contact">
                  Start a project
                </Link>
              </div>
            </section>
          );
        })}
      </div>
      <section className="ip-inset approach-catalog">
        <h2>
          Tools of <em>the trade.</em>
        </h2>
        <dl className="tool-sheet">
          {stack.map(({ category, tools }) => (
            <div key={category} className="approach-group tool-row">
              <dt>
                {category}
                <span>{tools.length}</span>
              </dt>
              <dd>
                <TechList tools={tools} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="ip-inset approach-catalog">
        <h2>
          Technical <em>skills.</em>
        </h2>
        <div className="skill-columns">
          {skills.map(({ category, tools }, i) => (
            <div key={category} className="approach-group skill-group">
              <span className="skill-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>{category}</h3>
              <ul className="skill-list">
                {tools.map((tool) => (
                  <li key={tool}>
                    {icons[tool] && (
                      <Image src={`/tech/${icons[tool]}.svg`} width={18} height={18} alt="" />
                    )}
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

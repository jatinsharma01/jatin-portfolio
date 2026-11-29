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
  [
    "Define the brief",
    "We walk through what your customers need to do and where they get stuck. Together we agree on the scope, priorities and milestones for the first release.",
  ],
  [
    "Review a prototype",
    "I map the main user journey and share a prototype. You can try the flow and flag missing steps before I build it.",
  ],
  [
    "Build and refine",
    "I share working features as they’re ready. We review them against the brief and decide which feedback belongs in this release.",
  ],
  [
    "Launch and hand over",
    "I test the key journeys with you, deploy the release and walk your team through running it. We leave with setup notes and a list of follow-up work.",
  ],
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
        <h2>
          How I work <em>with clients.</em>
        </h2>
        <ol>
          {process.map(([title, description]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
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
      {[
        { title: "Tools of", emphasis: "the trade.", groups: stack },
        { title: "Technical", emphasis: "skills.", groups: skills },
      ].map(({ title, emphasis, groups }) => (
        <section key={title} className="ip-inset approach-catalog">
          <h2>
            {title} <em>{emphasis}</em>
          </h2>
          <div className="approach-groups">
            {groups.map(({ category, tools }) => (
              <div key={category} className="approach-group">
                <h3>{category}</h3>
                <TechList tools={tools} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { education, experience, projects } from "./portfolio-data";
import { Roll } from "./site-chrome";
import "./home-sections.css";

const disciplines = [
  {
    name: "Full-stack",
    accent: "development",
    project: "the-pant-project",
    text: "I build complete web applications, from React and Next.js interfaces to Node.js APIs, payment integrations and databases.",
  },
  {
    name: "Mobile",
    accent: "applications",
    project: "dance-match-maker-app",
    text: "I build cross-platform apps with React Native and Expo, including live messaging, location services and offline workflows.",
  },
  {
    name: "AI",
    accent: "integrations",
    project: "truthly",
    text: "I build conversational AI experiences and connect language models to useful workflows. My AI work spans domain-focused assistants, payroll automation and interfaces for querying connected knowledge.",
  },
];

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <Link href={"/work/" + project.slug} className="work-tile">
      <div className="work-art">
        <Image
          src={project.image}
          alt={project.name + " interface"}
          width={1600}
          height={900}
          sizes="(max-width:800px) 90vw, 65vw"
        />
        <span className="work-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </span>
        <span className="work-view" aria-hidden="true">
          View ↗
        </span>
        <span className="work-cover" aria-hidden="true">
          <span className="work-cover-top">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span>{project.category}</span>
          </span>
          <span className="work-cover-body">
            <span className="work-cover-text">{project.description}</span>
            <span className="work-cover-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </span>
            <span className="work-cover-hint">Hover to preview ↗</span>
          </span>
        </span>
      </div>
      <div className="work-caption">
        <h3>
          {project.name} <span aria-hidden="true">↗</span>
        </h3>
      </div>
    </Link>
  );
}

function SectionLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="button button-blue">
      <Roll>{children}</Roll> <span aria-hidden="true">↗</span>
    </Link>
  );
}

const techIcons: [string, string][] = [
  ["react", "React"], ["nextjs", "Next.js"], ["typescript", "TypeScript"],
  ["javascript", "JavaScript"], ["nodejs", "Node.js"], ["express", "Express"],
  ["expo", "Expo"], ["android", "Android"], ["apple", "iOS"],
  ["tailwindcss", "Tailwind CSS"], ["html5", "HTML5"], ["redux", "Redux"],
  ["zustand", "Zustand"], ["framermotion", "Framer Motion"], ["materialui", "Material UI"],
  ["bootstrap", "Bootstrap"], ["angular", "Angular"], ["vuejs", "Vue.js"],
  ["graphql", "GraphQL"], ["axios", "Axios"], ["mongodb", "MongoDB"],
  ["postgresql", "PostgreSQL"], ["firebase", "Firebase"], ["supabase", "Supabase"],
  ["pinecone", "Pinecone"], ["python", "Python"], ["fastapi", "FastAPI"],
  ["rust", "Rust"], ["tauri", "Tauri"], ["electron", "Electron"],
  ["openai-icon", "OpenAI"], ["claude", "Claude"], ["gemini", "Gemini"],
  ["deepseek", "DeepSeek"], ["langchain", "LangChain"], ["githubcopilot", "GitHub Copilot"],
  ["cursor", "Cursor"], ["amazonwebservices", "AWS"], ["docker", "Docker"],
  ["vercel", "Vercel"], ["netlify", "Netlify"], ["git", "Git"],
  ["github", "GitHub"], ["postman", "Postman"], ["jest", "Jest"],
  ["figma", "Figma"], ["googleplay", "Google Play"],
];

// Logos drawn in black/dark grey: shown in white on the dark background.
const monoIcons = new Set(["apple", "cursor", "expo", "express", "figma", "framermotion", "github", "googleplay", "langchain", "nextjs", "openai-icon", "pinecone", "rust", "vercel"]);
// Two-tone logos with dark wordmarks: dark parts are lightened, brand colours kept.
const flipIcons = new Set(["amazonwebservices", "android", "claude", "firebase", "git", "mongodb", "netlify", "nodejs", "supabase", "tailwindcss", "vuejs"]);

function TechSlider() {
  return (
    <section className="tech-slider" aria-label="Technologies I use">
      <div className="tech-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="tech-row" aria-hidden={copy === 1 || undefined}>
            {techIcons.map(([file, name]) => (
              <li key={file}>
                <Image
                  src={`/tech/${file}.svg`}
                  alt={copy === 0 ? name : ""}
                  title={name}
                  width={160}
                  height={40}
                  className={monoIcons.has(file) ? "tech-mono" : flipIcons.has(file) ? "tech-flip" : undefined}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

export default function HomeSections() {
  const [discipline, setDiscipline] = useState(0);
  const [job, setJob] = useState(0);
  const active = disciplines[discipline];
  const project = projects.find((p) => p.slug === active.project)!;
  return (
    <div className="home-sections">
      <TechSlider />
      <section className="work-selection" aria-labelledby="selected">
        <div className="work-heading">
          <h2 id="selected">
            Selected
            <br />
            <em>work</em>
          </h2>
          <div>
            <p className="section-note">Selected projects / 01 to 04</p>
            <SectionLink href="/work">View all work</SectionLink>
          </div>
        </div>
        <div className="work-grid">
          {["truthly", "motorbike-expeditions", "prodexo", "astrology"]
            .map((slug) => projects.find((p) => p.slug === slug)!)
            .map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
        </div>
      </section>
      <section className="bio-block">
        <p className="section-note">02 / Behind the work</p>
        <div>
          <h2>
            Engineering with
            <br />
            <em>a business perspective.</em>
          </h2>
          <p>
            I’m a full-stack and mobile developer based in Chandigarh, India. Over
            the past three years I’ve built software for e-commerce, travel and
            AI-powered payroll. My MBA studies in business analytics shape how I
            approach performance, usability and growth.
          </p>
          <SectionLink href="/about">More about me</SectionLink>
        </div>
      </section>
      <section className="disciplines">
        <p className="section-note">03 / My approach</p>
        <div className="discipline-grid">
          <h2>
            What I do.
            <br />
            <em>How I work.</em>
          </h2>
          <p>
            I build web and mobile products for startups and businesses, from
            the first wireframe through deployment and support.
          </p>
          <ProjectCard key={active.project} project={project} index={discipline} />
          <div className="discipline-controls">
            <div role="group" aria-label="Engineering disciplines">
              {disciplines.map((d, i) => (
                <button
                  key={d.name}
                  onClick={() => setDiscipline(i)}
                  aria-pressed={discipline === i}
                >
                  <small>0{i + 1}</small>
                  {d.name} <em>{d.accent}</em>
                </button>
              ))}
            </div>
            <p aria-live="polite">{active.text}</p>
            <SectionLink href="/approach">Explore my approach</SectionLink>
          </div>
        </div>
      </section>
      <section className="history-block">
        <div>
          <p className="section-note">04 / Experience</p>
          <h2>
            Where I’ve
            <br />
            <em>worked.</em>
          </h2>
        </div>
        <div>
          <div className="job-slide" key={job} aria-live="polite">
            <h3>{experience[job].role}</h3>
            <p>{experience[job].description}</p>
            <strong>{experience[job].company}</strong>
            <small>
              {experience[job].period} · {experience[job].location}
            </small>
          </div>
          <div className="job-controls">
            <span>
              0{job + 1} <small>/ 0{experience.length}</small>
            </span>
            <div>
              <button
                disabled={job === 0}
                onClick={() => setJob(job - 1)}
                aria-label="Previous role"
              >
                ←
              </button>
              <button
                disabled={job === experience.length - 1}
                onClick={() => setJob(job + 1)}
                aria-label="Next role"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="education-band">
        <p className="section-note">05 / Education</p>
        <div>
          {education.map((e) => (
            <Link key={e.degree} href="/about">
              <em>{e.degree}</em>
              <span>{e.school}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

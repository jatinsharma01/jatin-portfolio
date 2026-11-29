import "../inside.css";
import { projects } from "../portfolio-data";
import { Introduction } from "./inner-components";
import ProjectFilter from "./project-filter";

export const metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <main className="inside">
      <Introduction
        label="My work"
        title={
          <>
            A selection of
            <br />
            <em>my work.</em>
          </>
        }
      >
        <p>
          Web platforms, mobile apps and AI integrations, from payroll software
          to travel booking.
        </p>
        <p className="ip-kicker">{projects.length} projects</p>
      </Introduction>
      <ProjectFilter />
    </main>
  );
}

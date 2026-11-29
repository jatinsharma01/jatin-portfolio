import { Introduction } from "../work/inner-components";
import EnquiryForm from "./enquiry-form";
import "../inside.css";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="inside">
      <Introduction
        label="Contact"
        title={
          <>
            Let’s build
            <br />
            <em>together.</em>
          </>
        }
      >
        <p>
          Tell me about the web or mobile app you’re working on. I’m open to
          freelance projects, full-time engineering roles, and mobile app
          consulting.
        </p>
      </Introduction>
      <section className="ip-inset ip-contact" aria-label="Contact details">
        <EnquiryForm />
        <aside>
          <div>
            <h2 className="ip-kicker">Email</h2>
            <a href="mailto:jatinabvgiet20@gmail.com">
              jatinabvgiet20@gmail.com
            </a>
          </div>
          <div>
            <h2 className="ip-kicker">Phone</h2>
            <a href="tel:+917018861957">+91 70188 61957</a>
          </div>
          <div>
            <h2 className="ip-kicker">Location</h2>
            <p>Based in Chandigarh, India. Working worldwide.</p>
          </div>
          <div>
            <h2 className="ip-kicker">Elsewhere</h2>
            <nav aria-label="Jatin’s social links">
              <a href="https://wa.me/917018861957">WhatsApp</a>
              <a href="https://linkedin.com/in/jatin-sharma-abvgiet">
                LinkedIn
              </a>
              <a href="https://github.com/jatin-sharma">GitHub</a>
            </nav>
          </div>
        </aside>
      </section>
    </main>
  );
}

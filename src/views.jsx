import { useState } from "react";
import {
  EMAIL,
  GITHUB,
  LINKEDIN,
  ORDER,
  RESUME,
  SECTIONS,
  SKYLINE_FAR,
  SKYLINE_NEAR,
  STACK,
  UMMAH,
} from "./data.js";

function Tower({ spec }) {
  const { beacon, ...style } = spec;
  return (
    <div className={beacon ? "tower tower-beacon" : "tower"} style={style}>
      {beacon ? <span className="tower-light" /> : null}
    </div>
  );
}

export function Home() {
  return (
    <div className="hero">
      <div className="hero-glow" />
      <div className="hero-glow hero-glow-drift" />

      <div className="skyline skyline-far">
        {SKYLINE_FAR.map((spec, i) => (
          <Tower key={i} spec={spec} />
        ))}
      </div>
      <div className="skyline skyline-near">
        {SKYLINE_NEAR.map((spec, i) => (
          <Tower key={i} spec={spec} />
        ))}
      </div>
      <div className="hero-fade" />

      <div className="hero-body">
        <div className="hero-copy">
          <div className="eyebrow">
            Full Stack Developer &nbsp;·&nbsp; AI Trainer
          </div>
          <h1 className="hero-title">
            Youssef
            <br />
            Bahloul
          </h1>
          <p className="hero-lede">
            Retrieval-augmented systems, fine-tuned vision models, and web
            products for real clients. Four archives below — open one.
          </p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#/ai-ml">
              Enter the archive
            </a>
            <a className="btn btn-ghost" href="#/about">
              About me
            </a>
          </div>
        </div>

        <div className="archive-grid">
          {ORDER.map((id) => {
            const s = SECTIONS[id];
            const count = s.projects.length;
            return (
              <a className="archive-card" href={`#/${id}`} key={id}>
                <span className="archive-meta">
                  {s.index} /{" "}
                  {count > 0
                    ? `${count} project${count === 1 ? "" : "s"}`
                    : "open slots"}
                </span>
                <span className="archive-name">{s.title}</span>
                <span className="archive-line">{s.card}</span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Project({ project, num, isOpen, onToggle }) {
  return (
    <div className="project">
      <button
        type="button"
        className="project-head"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="project-num">{num}</span>
        <span className="project-heading">
          <span className="project-name">{project.name}</span>
          <span className="project-line">{project.line}</span>
        </span>
        <span className="project-tags">
          {project.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </span>
        <span className="project-sign" aria-hidden="true">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen ? (
        <div className="project-detail">
          <div className="detail-col">
            <span className="detail-label">Problem</span>
            <p className="detail-text">{project.problem}</p>
          </div>
          <div className="detail-col">
            <span className="detail-label">Approach</span>
            <p className="detail-text">{project.approach}</p>
            {project.links.map((l) => (
              <a
                className="detail-link"
                href={l.href}
                target="_blank"
                rel="noreferrer"
                key={l.href}
              >
                {l.label} →
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function OpenSlot() {
  return (
    <div className="slot">
      <span className="slot-label">Open slot</span>
      <span className="slot-title">Project title</span>
      <span className="slot-line">
        One line on what it does, then problem and approach.
      </span>
    </div>
  );
}

export function Section({ route, placeholderSlots }) {
  const section = SECTIONS[route];
  const [open, setOpen] = useState(0);

  const at = ORDER.indexOf(route);
  const prev = at > 0 ? SECTIONS[ORDER[at - 1]] : null;
  const next = at < ORDER.length - 1 ? SECTIONS[ORDER[at + 1]] : null;
  const hasSlots =
    placeholderSlots && (route === "mobile" || route === "cyber");

  return (
    <div className="page page-section">
      <div className="crumb">
        <a className="crumb-link" href="#/">
          ← Index
        </a>
        <span>Archive {section.index}</span>
      </div>
      <h1 className="page-title page-title-in">{section.title}</h1>
      <div className="rule rule-in" />
      <p className="page-lede page-lede-in">{section.blurb}</p>

      <div className="project-list">
        {section.projects.map((p, i) => (
          <Project
            key={p.name}
            project={p}
            num={String(i + 1).padStart(2, "0")}
            isOpen={open === i}
            onToggle={() => setOpen(open === i ? -1 : i)}
          />
        ))}

        {hasSlots ? (
          <div className="slot-grid">
            <OpenSlot />
            <OpenSlot />
          </div>
        ) : null}
      </div>

      <nav className="pager">
        <a className="pager-link" href={prev ? `#/${ORDER[at - 1]}` : "#/"}>
          <span className="pager-label">← Previous</span>
          <span className="pager-name">{prev ? prev.title : "Index"}</span>
        </a>
        <a
          className="pager-link pager-next"
          href={next ? `#/${ORDER[at + 1]}` : "#/contact"}
        >
          <span className="pager-label">Next →</span>
          <span className="pager-name">
            {next ? next.title : "Get in touch"}
          </span>
        </a>
      </nav>
    </div>
  );
}

export function About() {
  return (
    <div className="page page-about page-fade">
      <div className="crumb">
        <a className="crumb-link" href="#/">
          ← Index
        </a>
      </div>
      <h1 className="page-title">About</h1>
      <div className="rule" />

      <div className="about-grid">
        <div>
          <p className="about-bio">
            My name is Youssef. I&apos;m a tech enthusiast with a background in
            software development and cybersecurity, and I&apos;m a current AI/ML
            Master&apos;s student.
          </p>
          <div className="about-actions">
            <a
              className="btn btn-solid"
              href={RESUME}
              download="Youssef-Bahloul.pdf"
            >
              Download résumé ↓
            </a>
            <a className="btn btn-ghost" href="#/contact">
              Contact
            </a>
          </div>

          <div className="certs">
            <span className="label">Certifications</span>
            <div className="cert">
              <span className="cert-dot" />
              <div className="cert-body">
                <span className="cert-name">CompTIA Security+</span>
                <span className="cert-state">Certified</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <span className="label">Stack</span>
          <div className="stack">
            {STACK.map((group) => (
              <div className="stack-group" key={group.label}>
                <span className="stack-label">{group.label}</span>
                <div className="stack-items">
                  {group.items.map((item) => (
                    <span className="stack-item" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const EMPTY_FORM = { name: "", email: "", message: "" };

export function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  const field = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    setSent(false);
  };

  const send = () => {
    const subject = encodeURIComponent(
      "Portfolio enquiry" + (form.name ? " — " + form.name : ""),
    );
    const body = encodeURIComponent(
      form.message + (form.email ? "\n\n" + form.email : ""),
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="page page-contact page-fade">
      <div className="crumb">
        <a className="crumb-link" href="#/">
          ← Index
        </a>
      </div>
      <h1 className="page-title">Contact</h1>
      <div className="rule" />
      <p className="page-lede">
        Open to AI/ML, full-stack and security work. Fastest route is email.
      </p>

      <div className="contact-grid">
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label className="field">
            <span className="field-label">Name</span>
            <input
              value={form.name}
              onChange={field("name")}
              placeholder="Your name"
            />
          </label>
          <label className="field">
            <span className="field-label">Email</span>
            <input
              type="email"
              value={form.email}
              onChange={field("email")}
              placeholder="you@company.com"
            />
          </label>
          <label className="field">
            <span className="field-label">Message</span>
            <textarea
              value={form.message}
              onChange={field("message")}
              rows={6}
              placeholder="What are you building?"
            />
          </label>
          <button className="btn btn-solid btn-send" type="submit">
            Send message
          </button>
          <span className="send-note" role="status">
            {sent
              ? `Opening your mail client — or write to ${EMAIL} directly.`
              : `Opens your mail client addressed to ${EMAIL}.`}
          </span>
        </form>

        <div className="contact-links">
          <a href={`mailto:${EMAIL}`}>
            Email<span className="arrow">→</span>
          </a>
          <a href={GITHUB} target="_blank" rel="noreferrer">
            GitHub<span className="arrow">→</span>
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">
            LinkedIn<span className="arrow">→</span>
          </a>
          <a href={UMMAH} target="_blank" rel="noreferrer">
            Ummah LLC<span className="arrow">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}

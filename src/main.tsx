import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import photo from "./assets/foto.png";
import mark from "./assets/mark.png";
import { experience, highlights, profile } from "./data/profile";
import { projects } from "./data/projects";
import { skillVisuals, type SkillVisual } from "./data/skillVisuals";
import { useAwayReminder } from "./useAwayReminder";
import { LangProvider, useLang } from "./i18n";
import "./styles.css";

const tabs = [
  { href: "#sobre", key: "about" },
  { href: "#experiencia", key: "experience" },
  { href: "#projetos", key: "projects" },
  { href: "#formacao", key: "education" },
  { href: "#contato", key: "contact" },
] as const;
function SocialIcon({ name }: { name: "github" | "gmail" | "linkedin" | "whatsapp" }) {
  return <img className="social-icon" src={new URL(`./assets/social/${name}.svg`, import.meta.url).href} alt="" width="18" height="18" />;
}

const whatsappUrl = (message: string) => `https://wa.me/${profile.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
const currentYear = new Date().getFullYear();
const curriculumUrl = "https://osoapy.github.io/my-curriculum/";

function Folder({ label }: { label: string }) {
  return (
    <span className="folder-wrap">
      <span className="folder-pixel" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

function RetroWindow({ title, className, children }: {
  title: string; className: string; children: React.ReactNode;
}) {
  const shellRef = useRef<HTMLDialogElement>(null);
  const maximizeRef = useRef<HTMLButtonElement>(null);
  const scrollPositionRef = useRef({ x: 0, y: 0 });
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const { ui } = useLang();

  function restoreScroll() {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(scrollPositionRef.current.x, scrollPositionRef.current.y);
    root.style.scrollBehavior = previousBehavior;
  }

  useLayoutEffect(() => {
    if (!maximized) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      restoreScroll();
    };
  }, [maximized]);

  function restore() {
    const dialog = shellRef.current!;
    dialog.close();
    dialog.open = true;
    setMaximized(false);
    maximizeRef.current?.focus({ preventScroll: true });
  }
  function maximize() {
    if (maximized) { restore(); return; }
    if (minimized) { setMinimized(false); return; }
    scrollPositionRef.current = { x: window.scrollX, y: window.scrollY };
    const dialog = shellRef.current!;
    dialog.close();
    dialog.showModal();
    setMaximized(true);
    restoreScroll();
  }
  function minimize() {
    if (maximized) restore();
    setMinimized(value => !value);
  }

  return (
    <div className={`${className} retro-window${minimized ? " is-minimized" : ""}`}>
      <dialog ref={shellRef} open className={`window-shell${maximized ? " is-maximized" : ""}${minimized ? " is-minimized" : ""}`}
        aria-label={title} onCancel={event => { event.preventDefault(); restore(); }}>
        <div className="titlebar">
          <span>{title}</span>
          <div className="title-controls">
            <button type="button" aria-label={`${minimized ? ui.window.restore : ui.window.minimize} ${title}`} aria-expanded={!minimized} onClick={minimize}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 12.5h10" /></svg>
            </button>
            <button type="button" ref={maximizeRef} aria-label={`${maximized ? ui.window.exitFullscreen : minimized ? ui.window.restore : ui.window.maximize} ${title}`} onClick={maximize}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" /></svg>
            </button>
            <button type="button" className="window-close" aria-label={`${ui.window.close} ${title}`} onClick={() => {
              if (maximized) { restore(); return; }
              window.dispatchEvent(new CustomEvent("portfolio-error", { detail: title }));
            }}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 3.5 9 9m0-9-9 9" /></svg>
            </button>
          </div>
        </div>
        <div className="window-content" inert={minimized}>{children}</div>
      </dialog>

    </div>
  );
}

type WindowError = { id: number; title: string };

function ErrorWindow({ error, onClose }: { error: WindowError; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { ui } = useLang();
  useEffect(() => { ref.current?.showPopover(); }, []);
  // Bounce across each axis to form a repeating zigzag, keeping the whole window on screen.
  const bounce = (step: number, period: number) => 1 - Math.abs((step % period) / (period / 2) - 1);
  const style = {
    "--error-x": bounce(error.id + 3, 16),
    "--error-y": bounce(error.id + 2, 10),
  } as CSSProperties;
  return createPortal(
    <div ref={ref} popover="manual" className="window-error" role="dialog"
      aria-label={ui.error.label(error.title)} style={style}
      onKeyDown={event => { if (event.key === "Escape") { event.stopPropagation(); onClose(); } }}>
      <div className="titlebar"><span>{ui.error.bar}</span><div className="title-controls">
        <button type="button" className="window-close" aria-label={ui.error.close} onClick={onClose}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 3.5 9 9m0-9-9 9" /></svg>
        </button>
      </div></div>
      <div className="error-message">
        <svg className="error-symbol" viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#c62b25" stroke="#801b17" strokeWidth="2" />
          <path d="m10 10 12 12m0-12L10 22" stroke="white" strokeWidth="4" />
        </svg>
        <div><h2>{ui.error.heading(error.title)}</h2><p>{ui.error.body}</p></div>
      </div>
      <div className="error-actions"><button type="button" className="send-button" onClick={onClose}>OK</button></div>
    </div>, document.body,
  );
}

function ErrorStack() {
  const [errors, setErrors] = useState<WindowError[]>([]);
  const nextId = useRef(0);
  useEffect(() => {
    const addError = (event: Event) => {
      const error = { id: nextId.current++, title: (event as CustomEvent<string>).detail };
      setErrors(current => [...current, error]);
    };
    window.addEventListener("portfolio-error", addError);
    return () => window.removeEventListener("portfolio-error", addError);
  }, []);
  return errors.map(error => <ErrorWindow key={error.id} error={error}
    onClose={() => setErrors(current => current.filter(item => item.id !== error.id))} />);
}

function External({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Skill({ name }: { name: string }) {
  const visual: SkillVisual = skillVisuals[name];
  const colors = {
    "--skill-from": visual.from,
    "--skill-to": visual.to,
  } as CSSProperties;
  return (
    <span className="skill" style={colors}>
      <img className={name === "FlutterFlow" ? "flutterflow-icon" : undefined} src={visual.icon} alt="" width="16" height="16" />
      <span className="skill-name">{name}</span>
    </span>
  );
}

function Taskbar() {
  const [time, setTime] = useState(new Date());
  const { ui, toggleLang } = useLang();
  useEffect(() => {
    const interval = window.setInterval(() => setTime(new Date()), 30000);
    return () => window.clearInterval(interval);
  }, []);
  return (
    <nav className="taskbar" aria-label={ui.navLabel}>
      {tabs.map((tab) => (
        <a className="task-tab" href={tab.href} key={tab.href}>
          {ui.tabs[tab.key]}
        </a>
      ))}
      <button type="button" className="task-lang" onClick={toggleLang} title={ui.switchLangTitle}>
        {ui.switchLang}
      </button>
      <a
        className="task-print"
        href={curriculumUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={ui.resumeTitle}
      >
        {ui.resume}
      </a>
      <time className="task-time" dateTime={time.toISOString()}>
        {time.toLocaleDateString(ui.locale, {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })}{" "}
        &nbsp;{" "}
        {time.toLocaleTimeString(ui.locale, {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </time>
    </nav>
  );
}

function ReturnReminder({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { ui } = useLang();

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    return () => {
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") onClose();
    if (event.key !== "Tab") return;
    const items =
      dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href]");
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      className="reminder-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="return-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="return-title"
        onKeyDown={onKeyDown}
      >
        <header className="return-titlebar">
          <img src={mark} alt="" width="16" height="16" />
          <b>{ui.reminder.bar}</b>
          <button ref={closeRef} onClick={onClose} aria-label={ui.reminder.close}>
          </button>
        </header>
        <div className="return-body">
          <img src={mark} alt="" width="42" height="42" />
          <div>
            <h2 id="return-title">{ui.reminder.heading}</h2>
            <p>{ui.reminder.body}</p>
          </div>
        </div>
        <div className="return-actions">
          <button onClick={onClose}>{ui.reminder.later}</button>
          <a href="#contato" onClick={() => {
            onClose();
            window.setTimeout(() => document.getElementById("contact-name")?.focus({ preventScroll: true }), 0);
          }}>
            {ui.reminder.contact}
          </a>
        </div>
        <div className="return-status">{ui.reminder.status}</div>
      </section>
    </div>
  );
}

function ProjectExplorer() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  const { ui, t } = useLang();
  return (
    <div className="explorer">
      <div className="explorer-intro">
        <div className="explorer-title">
          <span>{ui.explorer.my}</span>
          <strong>{ui.explorer.projects}</strong>
          <small>{ui.explorer.collection} / 2024-{currentYear}</small>
        </div>
        <p>{ui.explorer.intro}</p>
        <article className="project-detail" aria-live="polite">
          <span>{ui.explorer.file} 0{selected + 1}</span>
          <h3>{t(project.title)}</h3>
          <p>{t(project.description)}</p>
          <p>
            <b>{ui.explorer.stack}</b> {project.stack.map(t).join(", ")}
          </p>
          <p>
            <b>{ui.explorer.team}</b> {t(project.team)}
          </p>
          {project.url ? (
            <External href={project.url}>{ui.explorer.open}</External>
          ) : (
            <small>{ui.explorer.noLink}</small>
          )}
        </article>
      </div>
      <div className="folder-list" role="group" aria-label={ui.explorer.choose}>
        {projects.map((item, index) => (
          <button
            key={item.id}
            className={selected === index ? "folder-selected" : ""}
            onClick={() => setSelected(index)}
            aria-pressed={selected === index}
          >
            <Folder label={t(item.title)} />
          </button>
        ))}
      </div>
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const sendingRef = useRef(false);
  const { ui } = useLang();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return;
    sendingRef.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || !(result.success === true || result.success === "true")) {
        throw new Error("Não foi possível enviar");
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      sendingRef.current = false;
    }
  }

  return (
    <RetroWindow className="contact-compose" title={ui.form.window}>
      <div className="compose-recipient"><span>{ui.form.to}</span> {profile.email}</div>
      <form onSubmit={submit} aria-label={ui.form.label} aria-busy={status === "sending"}>
        <input type="hidden" name="_subject" value="Novo contato pelo portfólio" />
        <input type="hidden" name="_template" value="table" />
        <input className="form-trap" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <fieldset disabled={status === "sending"}>
          <label htmlFor="contact-name">{ui.form.name}</label>
          <input id="contact-name" name="name" autoComplete="name" required maxLength={100} placeholder={ui.form.namePlaceholder} />
          <label htmlFor="contact-email">{ui.form.email}</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder={ui.form.emailPlaceholder} />
          <label htmlFor="contact-message">{ui.form.message}</label>
          <textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={5} placeholder={ui.form.messagePlaceholder} />
          <button className="send-button" type="submit">{status === "sending" ? ui.form.sending : ui.form.send}</button>
        </fieldset>
        <div className="form-feedback" role="status" aria-live="polite">
          {status === "success" && ui.form.success}
          {status === "error" && <>{ui.form.errorBefore}<a href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer">{ui.form.errorLink}</a>.</>}
        </div>
      </form>
    </RetroWindow>
  );
}

function App() {
  const { showReminder, closeReminder } = useAwayReminder();
  const { ui, t } = useLang();
  const whatsapp = whatsappUrl(ui.whatsappMessage);
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    window.scrollTo(0, 0);
    document.documentElement.style.removeProperty("scroll-behavior");
  }, []);
  return (
    <div id="inicio" className="site">
      <header className="wallpaper">
        <div className="desktop-shortcuts">
          <a href="#sobre">
            <span className="shortcut-portrait">
              <img src={photo} alt="" />
            </span>
            <span>joao.exe</span>
          </a>
          <a href="#projetos">
            <Folder label={ui.desktop.files} />
          </a>
          <a href="#contato">
            <span className="mail-icon" aria-hidden="true">
              ✉
            </span>
            <span>{ui.desktop.contact}</span>
          </a>
        </div>
        <div className="wallpaper-title">
          <span className="year">{currentYear}-</span>
          <h1>{ui.hero.title}</h1>
          <p>{ui.hero.by}</p>
        </div>
        <span className="wallpaper-version">
          {ui.hero.version} 1.6.43+61
        </span>
      </header>

      <Taskbar />

      <main>
        <section id="sobre" className="about page-section">
          <div className="about-text">
            <div className="about-heading">
              <span>{ui.about.title1}</span>
              <strong>{ui.about.title2}</strong>
            </div>
            <h2>{profile.name}</h2>
            <p>{t(profile.intro)}</p>
            <h3>{ui.about.skills}</h3>
            <div className="skill-groups">
              {profile.skills.map((group) => (
                <div className="skill-group" key={t(group.group)}>
                  <h4>{t(group.group)}</h4>
                  <div>
                    {group.items.map((skill) => (
                      <Skill key={skill} name={skill} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-windows">
            <RetroWindow className="photo-window" title="MEET-JOAO">
              <img src={photo} alt={ui.about.photoAlt} />
              <div className="window-status">
                joao_gabriel.png (100%)
              </div>
            </RetroWindow>
            <RetroWindow className="social-window" title="SOCIALS">
              <div>
                <External href={profile.github}>
                  <SocialIcon name="github" /> github.com/Osoapy ↗
                </External>
                <External href={profile.linkedin}>
                  <SocialIcon name="linkedin" /> {ui.socials.linkedin}
                </External>
                <a href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name="gmail" /> {ui.socials.email}
                </a>
                <External href={whatsapp}><SocialIcon name="whatsapp" /> {ui.socials.whatsapp}</External>
              </div>
            </RetroWindow>
          </div>
        </section>

        <div className="window-divider">
          <span>curriculo.doc</span>
          <span>{ui.experience.divider}</span>
        </div>

        <section id="experiencia" className="experience page-section">
          <div className="section-side">
            <span className="section-code">{ui.experience.code}</span>
            <h2>
              {ui.experience.title1}
              <br />
              <em>{ui.experience.title2}</em>
            </h2>
            <p>{ui.experience.intro}</p>
          </div>
          <div className="jobs">
            {experience.map((job) => (
              <article className="job" key={`${job.company}-${t(job.period)}`}>
                <div className="job-title">
                  <h3>{t(job.role)}</h3>
                  <span>{t(job.period)}</span>
                </div>
                <b>{job.company}</b>
                <p>{t(job.description)}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="window-divider">
          <span>projetos.exe</span>
          <span>{ui.projectsDivider(projects.length)}</span>
        </div>

        <section id="projetos" className="projects page-section">
          <ProjectExplorer />
        </section>

        <div className="window-divider">
          <span>formacao.txt</span>
          <span>{ui.education.divider}</span>
        </div>

        <section id="formacao" className="education page-section">
          <div className="section-side">
            <span className="section-code">{ui.education.code}</span>
            <h2>
              {ui.education.title1}
              <br />
              <em>{ui.education.title2}</em>
            </h2>
            <p>{ui.education.intro}</p>
          </div>
          <div className="jobs education-list">
            {profile.education.map((item) => (
              <article className="job" key={t(item.title)}>
                <div className="job-title">
                  <h3>{t(item.title)}</h3>
                  <span>{t(item.period)}</span>
                </div>
                <b>{t(item.institution)}</b>
              </article>
            ))}
            <h3 className="extras-title">{ui.education.extras}</h3>
            <ul className="education-extras">
              {highlights.map((item) => (
                <li key={t(item)}>{t(item)}</li>
              ))}
            </ul>
            <h3 className="extras-title">{ui.education.languages}</h3>
            <p className="education-languages">
              {profile.languages.map(t).join(", ")}
            </p>
          </div>
        </section>

        <div className="window-divider">
          <span>mensagem.msg</span>
          <span>{ui.contact.divider}</span>
        </div>

        <section id="contato" className="contact page-section">
          <div>
            <span className="section-code">{ui.contact.code}</span>
            <h2>
              {ui.contact.title1}
              <br />
              <em>{ui.contact.title2}</em>
            </h2>
            <p>{ui.contact.intro}</p>
            <a className="email-link" href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer">
              {profile.email}
            </a>
            <p className="phone"><External href={whatsapp}>{profile.phone} / WhatsApp ↗</External></p>
            <div className="contact-links">
              <External href={profile.github}>GitHub ↗</External>
              <External href={profile.linkedin}>LinkedIn ↗</External>
              <External href={curriculumUrl}>{ui.contact.resume}</External>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="footer">
        <span>
          © {currentYear} {profile.name}
        </span>
        <span>{ui.footer.motto}</span>
        <a href="#inicio">{ui.footer.top}</a>
      </footer>
      <ErrorStack />
      {showReminder && <ReturnReminder onClose={closeReminder} />}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <LangProvider>
    <App />
  </LangProvider>,
);

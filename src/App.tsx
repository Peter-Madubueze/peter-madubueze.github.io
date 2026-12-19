import { useEffect, useState, type ReactNode } from "react";
import { articleHref, articles, getArticle, readingTimeMinutes } from "./articles";
import {
  about,
  certifications,
  contact,
  education,
  githubProfile,
  hero,
  nav,
  officePortrait,
  portrait,
  projects,
  repositories,
  roles,
  skillGroups,
  writing,
} from "./content";
import { MarkdownArticle } from "./markdown";
import {
  executiveDecks,
  executiveDecksIntro,
  productDocuments,
  productPortfolioIntro,
} from "./portfolio";

const sectionIds = nav.map((item) => item.id);

type Route =
  | { view: "home"; section: string }
  | { view: "article"; slug: string };

function parseRoute(hash: string): Route {
  const raw = hash.replace(/^#/, "");
  if (raw.startsWith("/articles/")) {
    return { view: "article", slug: raw.slice("/articles/".length) };
  }
  return { view: "home", section: raw };
}

function useRoute() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
}

function useActiveSection(ids: readonly string[], enabled: boolean) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!enabled) {
      setActive("");
      return;
    }

    const hash = window.location.hash.replace("#", "");
    if (hash && !hash.startsWith("/")) {
      document.getElementById(hash)?.scrollIntoView({ block: "start" });
    }

    let frame = 0;
    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(ids[ids.length - 1] ?? "");
        return;
      }
      const marker = window.innerHeight * 0.58;
      let current = "";
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids, enabled]);

  return active;
}

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Header({ active }: { active: string }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#top">
          Peter Madubueze
        </a>
        <nav aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-copy">
        <p className="kicker">{hero.location}</p>
        <h1 id="hero-name">{hero.name}</h1>
        <p className="tagline">
          {hero.tagline.split(" · ").map((part, index, parts) => (
            <span key={part}>
              {part}
              {index < parts.length - 1 ? "\u00A0· " : ""}
            </span>
          ))}
        </p>
        <p className="auth-badge">{hero.authorization}</p>
      </div>
      <figure className="portrait-frame">
        <img
          className="portrait object-cover object-top"
          src={`${import.meta.env.BASE_URL}${portrait.src}`}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          decoding="async"
          fetchPriority="high"
        />
      </figure>
      <div className="hero-actions">
        <a className="btn btn-primary" href="#projects">
          View Projects
        </a>
        <a className="btn btn-secondary" href="#decks">
          Portfolio Decks
        </a>
        <a className="btn btn-secondary" href="#contact">
          Contact
        </a>
        <ExternalLink className="btn btn-secondary" href={contact.linkedin}>
          LinkedIn
        </ExternalLink>
        <ExternalLink className="btn btn-secondary" href={contact.github}>
          GitHub
        </ExternalLink>
      </div>
    </section>
  );
}

function SectionHeading({ index, title, id }: { index: string; title: string; id: string }) {
  return (
    <div className="section-heading">
      <span className="section-index">{index}</span>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <SectionHeading index="01" title="About" id="about-title" />
      <div className="about-layout">
        <div className="measure">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <figure className="office-frame">
          <img
            className="object-cover object-top"
            src={`${import.meta.env.BASE_URL}${officePortrait.src}`}
            alt={officePortrait.alt}
            width={officePortrait.width}
            height={officePortrait.height}
            decoding="async"
          />
        </figure>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <SectionHeading index="02" title="Experience" id="experience-title" />
      <div className="timeline">
        {roles.map((role) => (
          <article className="role" key={role.title}>
            <p className="role-dates">{role.dates}</p>
            <div>
              <h3>{role.title}</h3>
              {role.organization ? <p className="org">{role.organization}</p> : null}
              <ul>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              {role.concurrent ? (
                <div className="concurrent">
                  <p className="kicker">Concurrent · {role.concurrent.dates}</p>
                  <h4>{role.concurrent.title}</h4>
                  <ul>
                    {role.concurrent.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <SectionHeading index="03" title="Skills & certifications" id="skills-title" />
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <section className="skill-group" key={group.title} aria-label={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="credentials">
        <div>
          <h3 className="credentials-title">Certifications</h3>
          <ul className="credential-list">
            {certifications.map((item) => (
              <li key={item.title}>
                <span className="credential-name">{item.title}</span>
                {item.detail ? <span className="credential-detail">{item.detail}</span> : null}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="credentials-title">Education</h3>
          <ul className="credential-list">
            {education.map((item) => (
              <li key={item.title}>
                <span className="credential-name">{item.title}</span>
                {item.detail ? <span className="credential-detail">{item.detail}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ProjectLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("#")) {
    return <a href={href}>{children}</a>;
  }
  return <ExternalLink href={href}>{children}</ExternalLink>;
}

function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <SectionHeading index="04" title="Projects & portfolio" id="projects-title" />
      <div className="project-list">
        {projects.map((project) => (
          <article className="project" id={project.id} key={project.id}>
            <div>
              <h3>
                {project.href ? (
                  <ExternalLink href={project.href}>{project.name}</ExternalLink>
                ) : (
                  project.name
                )}
              </h3>
              <p className="project-meta">{project.meta}</p>
              <ul>
                {project.summary.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {project.links.length > 0 ? (
                <p className="link-row">
                  {project.links.map((link) => (
                    <ProjectLink key={link.href} href={link.href}>
                      {link.label}
                    </ProjectLink>
                  ))}
                </p>
              ) : null}
              {project.href ? (
                <p className="project-url">
                  <ExternalLink href={project.href}>{project.href.replace(/^https:\/\//, "")}</ExternalLink>
                </p>
              ) : null}
            </div>
          </article>
        ))}

        <article className="project" id="github">
          <div>
            <h3>Open-source & cloud architecture on GitHub</h3>
            <p>
              Public cloud and serverless repositories on{" "}
              <ExternalLink href={githubProfile}>github.com/Peter-Madubueze</ExternalLink>.
            </p>
            <ul className="repo-list">
              {repositories.map((repo) => (
                <li key={repo.href}>
                  <ExternalLink href={repo.href}>{repo.name}</ExternalLink>
                  {repo.summary ? <p>{repo.summary}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section className="section" id="writing" aria-labelledby="writing-title">
      <SectionHeading index="05" title="Technical Writing" id="writing-title" />
      <p className="measure section-lead">
        Nine technical articles covering product builds, cloud architecture, and applied AI. Each
        article is published here in full.
      </p>
      <div className="article-list">
        {articles.map((article, index) => (
          <article className="article-card" key={article.slug}>
            <p className="project-meta">
              Article {String(index + 1).padStart(2, "0")}
              <span aria-hidden="true"> · </span>
              {readingTimeMinutes(article.source)} min read
            </p>
            <h3>
              <a href={articleHref(article.slug)}>{article.title}</a>
            </h3>
            <p>{article.summary}</p>
            <p className="link-row">
              <a href={articleHref(article.slug)}>Read article</a>
            </p>
          </article>
        ))}
      </div>
      <p className="link-row writing-secondary">
        <ExternalLink href={writing.profileHref}>{writing.profileLabel}</ExternalLink>
        <ExternalLink href={writing.caseStudyHref}>{writing.caseStudyLabel}</ExternalLink>
      </p>
    </section>
  );
}

function DocumentActions({ href, downloadName }: { href: string; downloadName: string }) {
  return (
    <p className="link-row">
      <a href={href} target="_blank" rel="noopener noreferrer">
        View PDF
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a href={href} download={downloadName}>
        Download PDF
      </a>
    </p>
  );
}

function ExecutiveDecks() {
  return (
    <section className="section" id="decks" aria-labelledby="decks-title">
      <SectionHeading index="06" title="Executive Portfolio Decks" id="decks-title" />
      <p className="measure section-lead">{executiveDecksIntro}</p>
      <div className="deck-grid">
        {executiveDecks.map((deck) => {
          const href = `${import.meta.env.BASE_URL}${deck.href}`;
          return (
            <article className="deck-card" key={deck.id}>
              <p className="project-meta">8-slide PDF</p>
              <h3>{deck.title}</h3>
              <p className="document-headline">{deck.headline}</p>
              <p>{deck.summary}</p>
              <DocumentActions href={href} downloadName={deck.downloadName} />
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ProductPortfolio() {
  return (
    <section className="section" id="product" aria-labelledby="product-title">
      <SectionHeading index="07" title="Product Management & Product Owner Portfolio" id="product-title" />
      <p className="measure section-lead">{productPortfolioIntro}</p>
      <div className="document-grid">
        {productDocuments.map((document) => {
          const href = `${import.meta.env.BASE_URL}${document.href}`;
          return (
            <article className="document-card" key={document.id}>
              <h3>{document.title}</h3>
              <p className="document-headline">{document.headline}</p>
              <p>{document.summary}</p>
              <DocumentActions href={href} downloadName={document.downloadName} />
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <SectionHeading index="08" title="Contact" id="contact-title" />
      <p className="contact-meta">
        {contact.location}
        <span aria-hidden="true"> · </span>
        {contact.availability}
      </p>
      <p className="contact-email">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>
      <p className="link-row">
        <ExternalLink href={contact.linkedin}>LinkedIn</ExternalLink>
        <ExternalLink href={contact.github}>GitHub</ExternalLink>
        <ExternalLink href={contact.medium}>Medium</ExternalLink>
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p className="footer-name">Peter Madubueze</p>
        <p>{contact.location}</p>
        <p>{hero.authorization}</p>
      </div>
    </footer>
  );
}

function ArticlePage({ slug }: { slug: string }) {
  const article = getArticle(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = article
      ? `${article.title} · Peter Madubueze`
      : "Article not found · Peter Madubueze";
    return () => {
      document.title = "Peter Madubueze · AI Product Strategist";
    };
  }, [article, slug]);

  if (!article) {
    return (
      <article className="article-page">
        <p className="article-back">
          <a href="#writing">Back to Technical Writing</a>
        </p>
        <h1>Article not found</h1>
        <p>That article is not published on this site.</p>
      </article>
    );
  }

  const splitAt = article.source.search(/\n## /);
  const intro = splitAt === -1 ? article.source : article.source.slice(0, splitAt);
  const rest = splitAt === -1 ? "" : article.source.slice(splitAt + 1);

  return (
    <article className="article-page" aria-labelledby="article-title">
      <p className="article-back">
        <a href="#writing">Back to Technical Writing</a>
        <span aria-hidden="true"> · </span>
        <a href="#top">Back to portfolio</a>
      </p>
      <MarkdownArticle source={intro} />
      <p className="article-meta">{readingTimeMinutes(article.source)} min read</p>
      {article.images.length > 0 ? (
        <div className="article-figures">
          {article.images.map((image) => (
            <figure className="article-figure" key={image.src}>
              <img
                src={`${import.meta.env.BASE_URL}${image.src}`}
                alt={image.alt}
                width={image.width}
                height={image.height}
                decoding="async"
              />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
      {rest ? <MarkdownArticle source={rest} /> : null}
      <p className="article-back article-back-end">
        <a href="#writing">Back to Technical Writing</a>
        <span aria-hidden="true"> · </span>
        <a href="#top">Back to portfolio</a>
      </p>
    </article>
  );
}

export default function App() {
  const route = useRoute();
  const onHome = route.view === "home";
  const active = useActiveSection(sectionIds, onHome);

  useEffect(() => {
    if (route.view === "home" && route.section && !route.section.startsWith("/")) {
      const frame = requestAnimationFrame(() => {
        document.getElementById(route.section)?.scrollIntoView({ block: "start" });
      });
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, [route]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header active={active} />
      <main id="main" tabIndex={-1}>
        <div className="shell" id="top">
          {route.view === "article" ? (
            <ArticlePage slug={route.slug} />
          ) : (
            <>
              <Hero />
              <About />
              <Experience />
              <Skills />
              <Projects />
              <Writing />
              <ExecutiveDecks />
              <ProductPortfolio />
              <Contact />
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

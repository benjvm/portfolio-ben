import * as PhotoDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { ArrowDown, ArrowUp, Download, Mail, MapPin, Plus } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SkillsViews } from "@/components/SkillsViews";
import { Projects } from "@/components/Projects";
import { Buddy } from "@/components/Buddy";
import { Contact } from "@/components/Contact";
import { Sketch } from "@/components/Sketch";
import aulaCampusLogo from "@/assets/aula-campus.png";
import cvPdfEn from "@/assets/Benjamin_Sanchez.pdf";
import cvPdfEs from "@/assets/Benjamin_Sanchez_ES.pdf";
import portrait from "@/assets/benjamin.jpg";
import sgicLogo from "@/assets/sgic.jpg";
import ucChileLogo from "@/assets/uc-chile.png";

import setupPhoto from "@/assets/behind-the-scenes/setup.jpeg";
import torontoPhoto from "@/assets/behind-the-scenes/esl-toronto.jpeg";
import volunteerPhoto from "@/assets/behind-the-scenes/volunteer.jpeg";
import campingPhoto from "@/assets/behind-the-scenes/camping.jpeg";
import carinoPhoto from "@/assets/behind-the-scenes/cariño.jpeg";

export const Route = createFileRoute("/")({ component: Portfolio });

const schools = [
  { key: "aulaCampus", name: "Aula Campus", logo: aulaCampusLogo },
  { key: "sgic", name: "St. George International College", logo: sgicLogo },
  { key: "ucChile", name: "Pontificia Universidad Católica de Chile", logo: ucChileLogo },
] as const;

function Portfolio() {
  const { t, i18n } = useTranslation();
  const cvPdf = i18n.resolvedLanguage?.startsWith("es") ? cvPdfEs : cvPdfEn;
  const cvFilename = i18n.resolvedLanguage?.startsWith("es")
    ? "Benjamin_Sanchez_CV_ES.pdf"
    : "Benjamin_Sanchez_CV.pdf";
  return (
    <div id="top">
      <header className="top-bar">
        <nav aria-label={t("nav.ariaLabel")}>
          <div className="preferences">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
          <a className="signature" href="#top">
            {t("about.name")}
          </a>
          <a
            className="cv"
            href={cvPdf}
            download={cvFilename}
            aria-label={t("nav.downloadCv")}
            title={t("nav.downloadCv")}
          >
            <Download size={16} aria-hidden="true" />
            {t("nav.cvShort")}
          </a>
        </nav>
      </header>
      <main>
        <Profile />
        <SkillsViews />
        <Experience />
        <Education />
        <Projects />
        <Scrapbook />
        <Contact />
      </main>
      <footer>
        <div className="footer-socials">
          {[
            { label: "GitHub", icon: FaGithub, href: "https://github.com/benjvm" },
            { label: "LinkedIn", icon: FaLinkedin, href: "https://linkedin.com/in/benjvm" },
            { label: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/sl.bvvnja" },
            {
              label: t("contact.fields.email"),
              icon: Mail,
              href: "mailto:benjasanchez730@gmail.com",
            },
          ].map(({ label, icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              aria-label={label}
              title={label}
              {...(href.startsWith("https") ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <Icon size={20} aria-hidden="true" />
            </a>
          ))}
        </div>
        <a href="#top">
          {t("nav.top")} <ArrowUp size={15} />
        </a>
      </footer>
      <Buddy />
    </div>
  );
}

function ValenciaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("es-ES", {
      timeZone: "Europe/Madrid",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const id = window.setInterval(tick, 10000);
    return () => window.clearInterval(id);
  }, []);
  return <time>{time}</time>;
}

function Profile() {
  const { t } = useTranslation();
  const links = [
    { key: "github", icon: FaGithub, href: "https://github.com/benjvm" },
    { key: "linkedin", icon: FaLinkedin, href: "https://linkedin.com/in/benjvm" },
    { key: "instagram", icon: FaInstagram, href: "https://www.instagram.com/sl.bvvnja" },
  ];
  const name = t("about.name");

  return (
    <section id="about" aria-label={t("about.label")}>
      <div className="identity">
        <div className="portrait">
          <img src={portrait} width="86" height="86" alt={name} />
          <Sketch kind="rays" />
        </div>
        <div>
          <h1 aria-label={name}>
            <span className="typed-name" aria-hidden="true">
              {name}
            </span>
          </h1>
          <p>{t("about.role")}</p>
        </div>
      </div>
      <div className="bio">
        <p>
          <Trans i18nKey="about.intro" components={{ hello: <strong /> }} />
        </p>
        <p>
          <Trans i18nKey="about.cloud" components={{ ink: <span className="underlined" /> }} />{" "}
          <Sketch kind="cloud" />
        </p>
      </div>
      <div className="profile-actions">
        <div className="location">
          <MapPin size={16} strokeWidth={1.9} aria-hidden="true" />
          {t("about.location")}
          <ValenciaClock />
        </div>
        <div className="socials">
          {links.map(({ key, icon: Icon, href }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={t("socials." + key)}
              title={t("socials." + key)}
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
        <div className="quick-links">
          <a href="#projects">
            {t("about.projects")} <ArrowDown size={16} />
          </a>
          <a href="#contact" className="contact-link">
            {t("about.contact")} <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const { t } = useTranslation();
  return (
    <section className="experience" id="experience" aria-labelledby="experience-title">
      <h2 className="section-title" id="experience-title">
        {t("experience.heading")} <Sketch kind="case" />
      </h2>
      {[
        ["hyliacom", "Hyliacom"],
        ["mcb", "MCB Express"],
      ].map(([key, company]) => (
        <details key={key}>
          <summary>
            <span className="dates">{t(`experience.${key}.dates`)}</span>
            <span>
              <strong>{company}</strong>
              <span className="role">{t(`experience.${key}.role`)}</span>
            </span>
            <Plus aria-hidden="true" size={18} />
          </summary>
          <p>{t(`experience.${key}.detail`)}</p>
        </details>
      ))}
    </section>
  );
}

function Education() {
  const { t } = useTranslation();
  return (
    <section className="education" id="education" aria-labelledby="education-title">
      <h2 className="section-title" id="education-title">
        {t("education.heading")} <Sketch kind="book" />
      </h2>
      <ul className="education-list" role="list">
        {schools.map(({ key, name, logo }) => (
          <li key={key}>
            <div className="education-logo" data-school={key}>
              <img src={logo} width={42} height={42} alt="" loading="lazy" />
            </div>
            <h3>{name}</h3>
            <p className="education-course">{t(`education.${key}.course`)}</p>
            <p className="education-meta">
              {t(`education.${key}.dates`)} · {t(`education.${key}.location`)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Scrapbook() {
  const { t } = useTranslation();
  return (
    <section id="scrapbook" aria-labelledby="scrapbook-title">
      <h2 className="section-title" id="scrapbook-title">
        {t("scrapbook.title")} <Sketch kind="camera" />
      </h2>
      <ol className="photos">
        {[
          { key: "setup", src: setupPhoto, position: "50% 67%" },
          { key: "toronto", src: torontoPhoto, position: "50% 45%" },
          { key: "volunteer", src: volunteerPhoto, position: "50% 66%" },
          { key: "camping", src: campingPhoto, position: "50% 65%" },
          { key: "carino", src: carinoPhoto, position: "50% 63%" },
        ].map(({ key, src, position }) => (
          <li key={key}>
            <PhotoDialog.Root>
              <figure>
                <PhotoDialog.Trigger asChild>
                  <button
                    type="button"
                    className="photo-trigger"
                    aria-label={t("scrapbook.open", { photo: t("scrapbook.photos." + key) })}
                  >
                    <img
                      src={src}
                      alt={t("scrapbook.photos." + key)}
                      width={132}
                      height={131}
                      loading="lazy"
                      style={{ objectPosition: position }}
                    />
                  </button>
                </PhotoDialog.Trigger>
                <figcaption>{t("scrapbook.photos." + key)}</figcaption>
              </figure>
              <PhotoDialog.Portal>
                <PhotoDialog.Overlay className="scrapbook-overlay" />
                <PhotoDialog.Content className="scrapbook-popup" aria-describedby={undefined}>
                  <figure>
                    <img src={src} alt={t("scrapbook.photos." + key)} />
                    <PhotoDialog.Title asChild>
                      <figcaption>{t("scrapbook.photos." + key)}</figcaption>
                    </PhotoDialog.Title>
                  </figure>
                  <PhotoDialog.Close className="photo-close" aria-label={t("scrapbook.close")}>
                    <X size={21} aria-hidden="true" />
                  </PhotoDialog.Close>
                </PhotoDialog.Content>
              </PhotoDialog.Portal>
            </PhotoDialog.Root>
          </li>
        ))}
      </ol>
    </section>
  );
}

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { Layers, List, Code2, Pause, Play } from "lucide-react";
import { Sketch } from "./Sketch";
import { skillGroups, skillIcons, skillColors, skillRows } from "./skills-data";
import "./skills.css";

function Token({ name }: { name: string }) {
  const Icon = skillIcons[name] ?? Code2;
  return (
    <span className="tech-token">
      <span className="skill-brand-icon" style={{ color: skillColors[name] }}>
        <Icon aria-hidden="true" className="size-[18px] shrink-0" />
      </span>
      <span>{name}</span>
    </span>
  );
}

function MovingRow({
  skills,
  label,
  reverse,
}: {
  skills: string[];
  label: string;
  reverse: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const sequence = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(1);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const container = viewport.current!;
    const original = sequence.current!;
    const measure = () => {
      const measured = original.getBoundingClientRect().width;
      if (!measured) return;
      setWidth(measured);
      setCopies(Math.max(1, Math.ceil(container.clientWidth / measured)));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(original);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="skills-lane" ref={viewport} role="group" aria-label={label}>
      <div
        className="skills-track"
        data-reverse={reverse}
        style={{ "--travel-time": `${Math.max((width * copies) / 28, 1)}s` } as CSSProperties}
      >
        {[0, 1].map((half) => (
          <div className="skills-sequence" key={half} aria-hidden={half === 1 ? true : undefined}>
            {Array.from({ length: copies }, (_, copy) => (
              <ul
                key={copy}
                ref={half === 0 && copy === 0 ? sequence : undefined}
                className="skills-repeat"
                aria-label={label}
                aria-hidden={half === 1 || copy > 0 ? true : undefined}
              >
                {skills.map((name) => (
                  <li key={name}>
                    <Token name={name} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsViews() {
  const { t } = useTranslation();
  const [view, setView] = useState<"animated" | "grouped">("animated");
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current!;
    let inView = false;
    const update = () => {
      element.dataset["running"] = String(inView && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? false;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const moving = view === "animated";
  const Toggle = moving ? List : Layers;
  const Playback = paused ? Play : Pause;
  const modeLabel = t(moving ? "skills.views.grouped" : "skills.views.animated");
  const playLabel = t(paused ? "skills.views.resume" : "skills.views.pause");
  return (
    <section id="skills" aria-labelledby="skills-heading" ref={root} data-paused={paused}>
      <div className="skills-head">
        <h2 id="skills-heading">
          {t("skills.label")} <Sketch kind="code" />
        </h2>
        <div role="group" aria-label={t("skills.views.view")}>
          {moving && (
            <button
              className="icon-btn playback"
              type="button"
              aria-controls="skills-content"
              aria-label={playLabel}
              title={playLabel}
              onClick={() => setPaused(!paused)}
            >
              <Playback size={16} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            aria-controls="skills-content"
            aria-label={modeLabel}
            title={modeLabel}
            onClick={() => setView(moving ? "grouped" : "animated")}
          >
            <Toggle size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id="skills-content">
        {moving
          ? skillRows.map((skills, index) => (
              <MovingRow
                key={index}
                skills={skills}
                label={t("skills.views.row", { number: index + 1 })}
                reverse={index % 2 === 1}
              />
            ))
          : skillGroups.map(({ id, icon: GroupIcon, skills }) => (
              <div key={id} className="skill-row">
                <h3>
                  <GroupIcon aria-hidden="true" size={16} />
                  {t("skills.groups." + id)}
                </h3>
                <ul aria-label={t("skills.groups." + id)}>
                  {skills.map((name) => (
                    <li key={name}>
                      <Token name={name} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
      </div>
    </section>
  );
}

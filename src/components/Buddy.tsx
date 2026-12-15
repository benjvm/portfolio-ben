import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./buddy.css";

type Mood = "awake" | "sleeping" | "falling" | "waving" | "angry" | "dazzled" | "pointing";
const idleTime = 4500;

export function Buddy() {
  const { t } = useTranslation();
  const anchor = useRef<HTMLDivElement>(null);
  const clicks = useRef(0);
  const [mood, setMood] = useState<Mood>("awake");
  const [line, setLine] = useState("");
  const [nearForm, setNearForm] = useState(false);
  const idle = useRef<number>(undefined);
  const reaction = useRef<number>(undefined);

  const stayAwake = useCallback(() => {
    window.clearTimeout(idle.current);
    window.clearTimeout(reaction.current);
    idle.current = window.setTimeout(() => {
      setMood("sleeping");
      setLine("");
    }, idleTime);
  }, []);

  const respond = useCallback(
    (mood: Mood, message: string) => {
      stayAwake();
      setMood(mood);
      setLine(message);
      reaction.current = window.setTimeout(() => {
        setMood("awake");
        setLine("");
      }, 2550);
    },
    [stayAwake],
  );

  function poke() {
    const index = clicks.current;
    clicks.current = (index + 1) % 5;
    respond(index === 2 || index === 3 ? "angry" : "waving", "buddy.replies." + index);
  }

  useEffect(() => {
    const element = anchor.current!;
    const form = document.querySelector<HTMLElement>("#contact form")!;
    const stack = document.getElementById("skills")!;
    const floating = window.matchMedia("(min-width: 1100px)");
    const updatePosition = () => {
      if (!floating.matches) {
        setNearForm(false);
        return;
      }
      const field = form.getBoundingClientRect();
      const stackBox = stack.getBoundingClientRect();
      const height = window.innerHeight;
      const atContact = field.top < height - 90;
      const center = Math.min(height - 139, Math.max(height * 0.48, stackBox.top + 124));
      element.style.setProperty("--buddy-top", center + "px");
      setNearForm(atContact);
    };
    const onScroll = () => {
      if (!floating.matches) return;
      updatePosition();
      stayAwake();
      setLine("");
      setMood("falling");
      reaction.current = window.setTimeout(() => setMood("awake"), 230);
    };
    const onTheme = () => {
      const light = document.documentElement.dataset["theme"] === "light";
      respond(light ? "dazzled" : "waving", light ? "buddy.light" : "buddy.dark");
    };
    stayAwake();
    updatePosition();
    const observer = new ResizeObserver(updatePosition);
    observer.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updatePosition);
    window.addEventListener("portfolio-theme-change", onTheme);
    return () => {
      window.clearTimeout(idle.current);
      window.clearTimeout(reaction.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("portfolio-theme-change", onTheme);
      observer.disconnect();
    };
  }, [respond, stayAwake]);

  const pose = mood;

  return (
    <div
      className="buddy"
      ref={anchor}
      data-pose={pose}
      data-hidden={nearForm}
      inert={nearForm}
      aria-hidden={nearForm}
    >
      <div aria-live="polite">
        {line && (
          <div className="speech" key={line}>
            {line === "buddy.replies.1" ? <a href="#projects">{t(line)} ↓</a> : t(line)}
          </div>
        )}
      </div>
      <button type="button" className="buddy-hit" onClick={poke} aria-label={t("buddy.label")}>
        <Figure pose={pose} pointing={false} />
      </button>
    </div>
  );
}

export function Figure({ pose, pointing }: { pose: Mood; pointing: boolean }) {
  const asleep = pose === "sleeping";
  const falling = pose === "falling";
  const angry = pose === "angry";
  const waving = pose === "waving";

  return (
    <svg className="buddy-drawing" viewBox="0 0 108 150" width="92" height="128" aria-hidden="true">
      {falling ? (
        <g className="speed-lines">
          <path d="M15 5L14 22 M94 12 L93 27 M8 75 L8 89 M101 63L101 71" />
        </g>
      ) : (
        <path className="ground" d="M26 139Q56 136 81 140 M39 142 L71 141" />
      )}
      {pose === "dazzled" ? (
        <Dazzled />
      ) : (
        <g className="figure">
          <path d="M54 68 Q53 89 54 106" />
          {falling ? (
            <g className="kicking">
              <path d="M54 105 Q33 112 39 124 L31 135 L26 134 M54 105 Q71 120 67 128 L73 140 L78 138" />
            </g>
          ) : (
            <path
              d={
                asleep && !pointing
                  ? "M54 106 Q39 101 37 112 L36 134 L29 135 M54 106 Q69 103 70 111 L71 134 L78 135"
                  : "M54 105 Q45 115 38 134 L31 135 M54 105 Q65 121 69 134 L76 134"
              }
            />
          )}
          {pointing ? (
            <g>
              <path d="M54 79 Q36 76 18 70 L10 69 M18 70L14 74L19 73 M54 92Q35 94 18 89L9 88 M18 89L13 93L19 92" />
              <path className="emphasis" d="M4 62L8 65M2 80L6 80M3 98L7 95" />
            </g>
          ) : falling ? (
            <g className="flailing">
              <path d="M53 88 Q31 72 16 42L10 38M16 42L15 34 M54 87 Q82 66 92 39L92 32M92 39L99 34" />
            </g>
          ) : angry ? (
            <path d="M53 78L41 95L23 73L17 68M23 73L23 65 M54 78L65 95L84 71L89 67M84 71L83 64" />
          ) : waving ? (
            <>
              <path d="M54 79Q38 86 31 99L26 100M31 99L31 104" />
              <path d="M54 81Q85 79 90 55L95 50 M90 55L89 48" />
            </>
          ) : (
            <path d="M54 76 L37 94 Q44 97 60 91 M54 76 L71 91 Q61 94 48 89" />
          )}
          <g>
            <path d="M54 18 C54 9 47 7 50 4 C54 0 60 9 53 11 Q60 10 64 4" />
            <path
              className="face"
              d="M52 17 C72 16 81 31 79 47 C78 62 68 70 53 69 C36 69 27 60 28 44 C28 28 36 17 52 17Z"
            />
            {asleep ? (
              <path d="M37 42Q41 48 47 42 M59 42Q65 48 70 42 M50 56 Q53 54 57 56" />
            ) : pointing ? (
              <path d="M39 35L46 42L38 47M64 35L57 43L63 47 M47 54Q61 48 59 58Q56 65 49 59" />
            ) : (
              <>
                <g className="eyes" fill="currentColor">
                  <rect x="39" y="34" width="7" height="13" rx="3.3" />
                  <rect x="61" y="34" width="7" height="13" rx="3.3" />
                </g>
                {angry ? (
                  <path d="M36 25L47 32M59 32L70 25 M47 58Q54 52 60 58" />
                ) : falling ? (
                  <ellipse cx="54" cy="56" rx="5" ry="6" />
                ) : (
                  <path
                    d={
                      waving
                        ? "M45 53Q53 55 63 51Q55 67 45 53Z"
                        : "M46 54 Q52 61 61 53 M59 51L63 55"
                    }
                  />
                )}
              </>
            )}
          </g>
          {asleep && (
            <g className="snoring">
              <path d="M82 34l6 -1 -5 7 7 -1" />
              <path d="M91 21l8 -1 -7 9 9 -1" />
              <path d="M79 8l9 -2 -7 11 10 -2" />
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

// A single exaggerated pose for the switch to light mode.
function Dazzled() {
  return (
    <g>
      <path d="M47 78 Q68 91 67 109 L46 116 L38 134 L30 134 M67 109L87 118L91 134L99 135" />
      <path d="M57 87 Q24 92 9 65 L18 40 M58 88 Q88 97 96 69 L80 40" />
      <g transform="rotate(-17 44 48)">
        <path
          className="face"
          d="M18 45C18 27 28 20 44 20C63 20 72 33 72 52L70 68C68 85 25 86 21 70Z"
        />
        <path d="M45 20C45 10 38 11 40 7C43 4 50 12 45 14Q50 14 55 9" />
        <g fill="white" strokeWidth="2.3">
          <ellipse cx="33" cy="40" rx="9" ry="12" />
          <ellipse cx="56" cy="39" rx="9.5" ry="12" />
        </g>
        <g stroke="#e04526" fill="#ffb02c" strokeWidth="2.6">
          <circle cx="34" cy="36" r="3.3" />
          <circle cx="55" cy="35" r="3.3" />
        </g>
        <path
          strokeWidth="2.5"
          stroke="#525469"
          d="M34 32C27 26 40 22 33 15S35 5 31 1 M55 31C48 25 63 21 57 16S62 7 58 2"
        />
        <path
          fill="currentColor"
          d="M28 70C25 49 61 43 64 68Q65 76 58 73Q45 70 33 74Q28 75 28 70Z"
        />
        <path stroke="white" strokeWidth="3.5" d="M33 62Q43 51 58 58" />
        <path stroke="#ff9891" strokeWidth="3" d="M39 69Q46 64 55 68" />
      </g>
      <path d="M18 40L14 33 M18 40L20 30 M18 40L25 33 M80 40L72 34 M80 40L78 29 M80 40L85 31" />
      <path strokeWidth="2.4" d="M5 21L11 26M2 32L8 33M87 21L92 14M93 29L101 26" />
    </g>
  );
}

import { useState, type FormEvent } from "react";
import { useHydrated } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useTranslation } from "react-i18next";
import { Send } from "lucide-react";
import { contactMessageLimit, contactSchema } from "@/lib/contact-schema";
import { sendContactMessage } from "@/lib/contact.functions";
import { ContactBuddy } from "./ContactBuddy";
import { Sketch } from "./Sketch";

const emailAddress = "benjasanchez730@gmail.com";

export function Contact() {
  const { t } = useTranslation();
  const hydrated = useHydrated();
  const sendMessage = useServerFn(sendContactMessage);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "draft">(
    "idle",
  );
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "contact.errors.checkForm");
      setStatus("error");
      return;
    }
    const { name, email, message } = parsed.data;
    const prepareDraft = () => {
      const body = encodeURIComponent(message + "\n\n" + name + "\n" + email);
      setDraft(
        `mailto:${emailAddress}?subject=${encodeURIComponent("Portfolio · " + name)}&body=${body}`,
      );
      setStatus("draft");
    };

    setStatus("submitting");
    try {
      const result = await sendMessage({ data: parsed.data });
      if (result === "draft") return prepareDraft();
      if (result !== "sent") {
        setStatus("error");
        setError(result === "invalid" ? "contact.errors.checkForm" : "contact.errors.sendFailed");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("contact.errors.sendFailed");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title">
      <h2 className="section-title" id="contact-title">
        {t("contact.heading")} <Sketch kind="heart" />
      </h2>
      <p>{t("contact.intro")}</p>
      <form
        aria-label={t("contact.formAria")}
        method="post"
        onSubmit={submit}
        onChange={() => {
          if (status !== "submitting") setStatus("idle");
        }}
      >
        {(["name", "email"] as const).map((field) => (
          <label key={field}>
            {t("contact.fields." + field)}
            <input
              name={field}
              autoComplete={field}
              type={field === "name" ? "text" : "email"}
              required
              maxLength={field === "name" ? 100 : 254}
              placeholder={t("contact.placeholders." + field)}
            />
          </label>
        ))}
        <label className="message">
          {t("contact.fields.message")}
          <textarea
            name="message"
            rows={5}
            required
            minLength={10}
            maxLength={contactMessageLimit}
            placeholder={t("contact.placeholders.message")}
          />
        </label>
        <label className="sr-only" aria-hidden="true">
          {t("contact.fields.website")}
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <div className="send">
          <button
            type="submit"
            className="send-button"
            disabled={!hydrated || status === "submitting"}
          >
            {status === "submitting" ? t("contact.submitting") : t("contact.submit")}{" "}
            <Send size={16} />
          </button>
          {status === "idle" && <a href={"mailto:" + emailAddress}>{emailAddress}</a>}
          {status === "success" && <p role="status">{t("contact.success")}</p>}
          {status === "error" && <p role="alert">{t(error)}</p>}
          {status === "draft" && (
            <p role="status">
              {t("contact.draft")} <a href={draft}>{t("contact.openMail")} ↗</a>
            </p>
          )}
        </div>
        <ContactBuddy />
      </form>
    </section>
  );
}

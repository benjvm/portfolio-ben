import { z } from "zod";

export const contactMessageLimit = 2000;

const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeTemplateText(value: string) {
  return value.replace(/[&<>"']/g, (character) => htmlEntities[character] ?? character);
}

export const contactSchema = z.strictObject({
  name: z
    .string()
    .trim()
    .min(1, "contact.errors.nameRequired")
    .max(100, "contact.errors.nameTooLong"),
  email: z
    .string()
    .trim()
    .max(254, "contact.errors.emailTooLong")
    .pipe(z.email("contact.errors.emailInvalid")),
  message: z
    .string()
    .trim()
    .min(10, "contact.errors.messageTooShort")
    .refine(
      (value) =>
        value.length <= contactMessageLimit &&
        escapeTemplateText(value).length <= contactMessageLimit,
      {
        message: "contact.errors.messageTooLong",
      },
    ),
  website: z.string().max(0, "contact.errors.invalidSubmission").optional().default(""),
});

export type ContactMessage = z.infer<typeof contactSchema>;

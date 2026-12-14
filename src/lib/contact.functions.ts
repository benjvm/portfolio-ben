import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";

import { contactSchema } from "./contact-schema";
import { sendContactEmail } from "./contact.server";

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = contactSchema.safeParse(input);
    return parsed.success ? parsed.data : null;
  })
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    if (!data) return "invalid";

    try {
      return await sendContactEmail(data);
    } catch {
      console.error("Contact email delivery failed.");
      return "failed";
    }
  });

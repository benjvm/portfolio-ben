import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact-schema";
import { sendContactEmail } from "./contact.server";

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    if (
      !process.env["RESEND_API_KEY"] ||
      !process.env["CONTACT_TO_EMAIL"] ||
      !process.env["RESEND_FROM_EMAIL"]
    ) {
      return { success: false };
    }

    await sendContactEmail(data);
    return { success: true };
  });

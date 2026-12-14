import "@tanstack/react-start/server-only";
import { Resend } from "resend";

import { escapeTemplateText, type ContactMessage } from "./contact-schema";

export async function sendContactEmail({ name, email, message }: ContactMessage) {
  const apiKey = process.env["RESEND_API_KEY"];
  const recipient = process.env["CONTACT_TO_EMAIL"];
  const sender = process.env["RESEND_FROM_EMAIL"];

  if (!apiKey || !recipient || !sender) return "draft";

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: `Benjamin Sánchez Contact <${sender}>`,
    to: [recipient],
    replyTo: email,
    template: {
      id: "formulario-portfolio",
      variables: {
        sender_name: escapeTemplateText(name),
        sender_email: escapeTemplateText(email),
        message: escapeTemplateText(message),
      },
    },
  });

  if (error || !data) {
    throw new Error("Resend could not deliver the contact message.");
  }

  return "sent";
}

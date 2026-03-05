import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(1),
});

const app = new Hono<{ Bindings: Env }>();

type EmailPayload = {
  to: string;
  from: string;
  subject: string;
  text: string;
};

type EmailServiceBinding = {
  send: (payload: EmailPayload) => Promise<unknown>;
};

app.post("/api/contact", zValidator("json", contactSchema), async (c) => {
  const data = c.req.valid("json");
  
  try {
    // Send email using the EMAILS service
    const emailService = c.env.EMAILS as unknown as EmailServiceBinding;

    await emailService.send({
      to: "chatrapathireddythigull@gmail.com",
      from: "noreply@yourdomain.com", // Must be a verified domain in production
      subject: `Portfolio Contact: ${data.subject}`,
      text: `
Name: ${data.name}
Email: ${data.email}
Subject: ${data.subject}

Message:
${data.message}
      `,
    });

    return c.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return c.json({ success: false, error: "Failed to send email" }, 500);
  }
});

export default app;

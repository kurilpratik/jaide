import "server-only";
import { Resend } from "resend";

// Until a domain is verified in Resend, onboarding@resend.dev can only deliver
// to the address that owns the Resend account.
const from = "Jaide <onboarding@resend.dev>";
const to = "jaideecotech@gmail.com";

type Enquiry = { name: string; email: string; service: string };

export async function sendEnquiryEmail({ name, email, service }: Enquiry) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set.");

  // Resend reports API failures in `error` instead of throwing.
  const { error } = await new Resend(key).emails.send({
    from,
    to,
    replyTo: email,
    subject: `New enquiry from ${name.replace(/\s+/g, " ")}`,
    text: `Name: ${name}\nEmail: ${email}\nService: ${service}`,
  });
  if (error) throw new Error(`${error.name}: ${error.message}`);
}

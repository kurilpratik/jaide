"use server";

import { after } from "next/server";
import { emitPostHogLog, flushPostHogLogs, SeverityNumber } from "@/lib/posthog-logger";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { getStarted } from "./content";
import { sendEnquiryEmail } from "./enquiry-email";

export type EnquiryResult = "saved" | "invalid" | "failed";

function field(data: FormData, name: string) {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function saveEnquiry(data: FormData): Promise<EnquiryResult> {
  const name = field(data, "name");
  const email = field(data, "email");
  const service = field(data, "service");

  if (
    !name ||
    name.length > 200 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+$/.test(email) ||
    !getStarted.services.includes(service)
  ) {
    emitPostHogLog(SeverityNumber.WARN, "Enquiry rejected by validation");
    after(flushPostHogLogs);
    return "invalid";
  }

  try {
    await getDb().insert(enquiries).values({ name, email, service });
  } catch (error) {
    // Drizzle's message includes the query parameters, so log only the cause.
    console.error("Could not save enquiry:", error instanceof Error ? (error.cause ?? error.name) : "unknown error");
    emitPostHogLog(SeverityNumber.ERROR, "Enquiry could not be saved", { service });
    after(flushPostHogLogs);
    return "failed";
  }

  // The enquiry is already stored, so a failed email must not prompt a resubmission.
  try {
    await sendEnquiryEmail({ name, email, service });
  } catch (error) {
    console.error("Could not email enquiry:", error instanceof Error ? error.message : "unknown error");
  }
  emitPostHogLog(SeverityNumber.INFO, "Enquiry saved", { service });
  after(flushPostHogLogs);
  return "saved";
}

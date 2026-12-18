import { SeverityNumber, type Logger } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

export { SeverityNumber };

type PostHogLogs = { provider: LoggerProvider; logger: Logger };

let postHogLogs: PostHogLogs | null | undefined;

// Dedicated logger for PostHog Logs. Only lines emitted through it are exported;
// the app's existing console output is untouched. Returns null when PostHog is not
// configured, so a missing token never breaks the app (the missing-token warning is
// already raised by lib/posthog-server.ts).
function getPostHogLogs(): PostHogLogs | null {
  if (postHogLogs !== undefined) return postHogLogs;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
  if (!token || !host) {
    postHogLogs = null;
    return postHogLogs;
  }

  // Logs are ingested on the "i." host, not the app host.
  const ingestHost = host.replace(/\/+$/, "").replace(/^(https?:\/\/)(us|eu)\.posthog\.com/, "$1$2.i.posthog.com");

  const provider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "jaide-web" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${ingestHost}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }),
      }),
    ],
  });

  // Flush whatever is still buffered when the process winds down; never block startup.
  process.once("beforeExit", () => {
    provider.shutdown().catch(() => {});
  });

  postHogLogs = { provider, logger: provider.getLogger("jaide-web") };
  return postHogLogs;
}

export function emitPostHogLog(
  severityNumber: SeverityNumber,
  body: string,
  attributes?: Record<string, string | number | boolean>,
): void {
  try {
    getPostHogLogs()?.logger.emit({ body, severityNumber, attributes });
  } catch {
    // Logging must never fail the app's own work.
  }
}

// Short bounded flush for per-request (serverless) invocations; call from after().
export async function flushPostHogLogs(): Promise<void> {
  try {
    await Promise.race([getPostHogLogs()?.provider.forceFlush(), new Promise((resolve) => setTimeout(resolve, 2000))]);
  } catch {
    // Delivery problems must never surface to the app.
  }
}

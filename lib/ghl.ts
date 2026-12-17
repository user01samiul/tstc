// Sends website form notifications through the GoHighLevel (Vex Management)
// workflow "T&S Website - Form Submissions". The workflow's Inbound Webhook
// trigger creates/updates the contact, tags it, and emails `notifyEmail`
// with `emailSubject` / `emailBody`. Only the admin is emailed — never the
// person who submitted the form.

// Website form notifications go to these admins (client request, Dec 2026),
// except the career form, which sends to Operations (see app/api/career).
// Each address gets its own workflow run.
export const ADMIN_RECIPIENTS = ["Taj@tstc.com.au", "Saadat@tstc.com.au"];

type Submitter = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
};

type NotifyOptions = {
  formType: string;
  /** Admin addresses; defaults to ADMIN_RECIPIENTS. */
  recipients?: string | string[];
  subject: string;
  /** HTML body of the admin email. */
  html: string;
  submitter: Submitter;
};

export function parseRecipients(value: string | string[]): string[] {
  const list = Array.isArray(value) ? value : value.split(",");
  return list.map((addr) => addr.trim()).filter(Boolean);
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Builds the admin email: a heading plus a two-column table of fields. */
export function buildAdminEmail(
  heading: string,
  rows: [label: string, value: string][],
  footer: string,
  extraHtml = ""
): string {
  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px 8px 0;color:#555;vertical-align:top;white-space:nowrap;"><strong>${escapeHtml(
          label
        )}:</strong></td><td style="padding:8px 0;color:#222;">${escapeHtml(
          value || "-"
        ).replace(/\n/g, "<br>")}</td></tr>`
    )
    .join("");

  return `<div style="font-family:'Segoe UI',Arial,sans-serif;background:#f7f7f9;padding:32px;border-radius:12px;max-width:560px;margin:auto;">
<h2 style="color:#1a202c;margin:0 0 16px;">${escapeHtml(heading)}</h2>
<table style="width:100%;border-collapse:collapse;">${tableRows}</table>
${extraHtml}
<div style="margin-top:32px;font-size:13px;color:#888;">${escapeHtml(footer)}</div>
</div>`;
}

export async function notifyAdmins({
  formType,
  recipients = ADMIN_RECIPIENTS,
  subject,
  html,
  submitter,
}: NotifyOptions): Promise<void> {
  const webhookUrl = process.env.GHL_WEBHOOK_URL;
  if (!webhookUrl) {
    throw new Error("GHL_WEBHOOK_URL is not set");
  }

  const to = parseRecipients(recipients);
  if (to.length === 0) {
    throw new Error(`No admin recipients configured for ${formType}`);
  }

  const submittedAt = new Date().toLocaleString("en-AU", {
    timeZone: "Australia/Sydney",
  });
  const firstName = submitter.firstName?.trim() || "";
  const lastName = submitter.lastName?.trim() || "";

  // One workflow run per admin address, so every recipient gets the email.
  await Promise.all(
    to.map(async (notifyEmail) => {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType,
          firstName,
          lastName,
          fullName: [firstName, lastName].filter(Boolean).join(" "),
          email: submitter.email?.trim() || "",
          phone: submitter.phone?.trim() || "",
          notifyEmail,
          emailSubject: subject,
          emailBody: html,
          submittedAt,
          source: "tstc.com.au",
        }),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(
          `GHL webhook failed (${res.status}) for ${formType}: ${text.slice(0, 200)}`
        );
      }
    })
  );
}

/** Splits "Jane Mary Smith" into first name "Jane" and last name "Mary Smith". */
export function splitName(name: string): { firstName: string; lastName: string } {
  const parts = String(name || "").trim().split(/\s+/);
  return { firstName: parts[0] || "", lastName: parts.slice(1).join(" ") };
}

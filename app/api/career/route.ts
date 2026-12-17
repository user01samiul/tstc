import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { buildAdminEmail, escapeHtml, notifyAdmins } from "@/lib/ghl";

type StoredFile = { name: string; url?: string };

// Uploads the applicant's files to Vercel Blob so the admin email can link to
// them (GHL emails can't carry attachments sent from the website).
async function storeFiles(files: File[], applicant: string): Promise<StoredFile[]> {
  const real = files.filter((f) => f && typeof f !== "string" && f.size > 0);
  if (real.length === 0) return [];

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.error("BLOB_READ_WRITE_TOKEN is not set; career files not stored");
    return real.map((f) => ({ name: f.name }));
  }

  const folder = applicant.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);
  return Promise.all(
    real.map(async (file) => {
      try {
        const safeName = file.name.replace(/[^\w.\-]+/g, "_");
        const blob = await put(`career-applications/${folder}/${safeName}`, file, {
          access: "public",
          addRandomSuffix: true,
          contentType: file.type || undefined,
        });
        return { name: file.name, url: blob.url };
      } catch (err) {
        console.error(`Failed to store career file ${file.name}:`, err);
        return { name: file.name };
      }
    })
  );
}

function filesHtml(stored: StoredFile[]): string {
  if (stored.length === 0) return "";
  const items = stored
    .map((f) =>
      f.url
        ? `<li style="margin:4px 0;"><a href="${escapeHtml(f.url)}" style="color:#1d4ed8;">${escapeHtml(f.name)}</a></li>`
        : `<li style="margin:4px 0;color:#b91c1c;">${escapeHtml(f.name)} (upload failed, please ask the applicant to email it)</li>`
    )
    .join("");
  return `<h3 style="color:#1a202c;margin:24px 0 8px;font-size:16px;">Attached documents</h3><ul style="padding-left:20px;margin:0;">${items}</ul>`;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const firstName = formData.get("firstName") as string;
    const familyName = formData.get("familyName") as string;
    const phoneNumber = formData.get("phoneNumber") as string;
    const email = formData.get("email") as string;
    const streetAddress = formData.get("streetAddress") as string;
    const suburb = formData.get("suburb") as string;
    const message = formData.get("message") as string;
    const canDriveManual = formData.get("canDriveManual") as string;
    const hasOwnVehicle = formData.get("hasOwnVehicle") as string;
    const shiftPreference = formData.get("shiftPreference") as string;
    const daysAvailable = formData.getAll("daysAvailable[]") as string[];
    const qualifications = formData.getAll("qualifications[]") as string[];
    const files = formData.getAll("files") as File[];

    if (
      !firstName ||
      !familyName ||
      !phoneNumber ||
      !email ||
      !streetAddress ||
      !suburb ||
      !canDriveManual ||
      !hasOwnVehicle ||
      !shiftPreference
    ) {
      return NextResponse.json(
        { error: "All required fields must be filled" },
        { status: 400 }
      );
    }

    const stored = await storeFiles(files, `${firstName}-${familyName}`);

    await notifyAdmins({
      formType: "career",
      // Employment applications go to Operations, not the general admins.
      recipients: ["Operations@tstc.com.au"],
      subject: `New Career Application from ${firstName} ${familyName}`,
      html: buildAdminEmail(
        "New Career Application",
        [
          ["First Name", firstName],
          ["Family Name", familyName],
          ["Phone", phoneNumber],
          ["Email", email],
          ["Street Address", streetAddress],
          ["Suburb", suburb],
          ["Message", message],
          ["Can Drive Manual", canDriveManual],
          ["Has Own Vehicle", hasOwnVehicle],
          ["Shift Preference", shiftPreference],
          ["Days Available", daysAvailable.join(", ")],
          ["Qualifications", qualifications.join(", ")],
        ],
        "Sent via the T&S Traffic Solutions website career form.",
        filesHtml(stored)
      ),
      submitter: { firstName, lastName: familyName, email, phone: phoneNumber },
    });

    return NextResponse.json(
      { message: "Application submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending career application notification:", error);
    return NextResponse.json(
      { error: "Failed to send application" },
      { status: 500 }
    );
  }
}

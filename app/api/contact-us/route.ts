import { NextResponse } from "next/server";
import { buildAdminEmail, notifyAdmins, splitName } from "@/lib/ghl";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, service } = body;
    // Message is optional on the form
    const message = body.message?.trim() || "(no message)";

    if (!name || !phone || !email || !service) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    await notifyAdmins({
      formType: "contact-us",
      recipients: process.env.CONTACT_US_RECIPIENT || "HR@tstc.com.au",
      subject: `New Website Enquiry from ${name}`,
      html: buildAdminEmail(
        "New Contact Form Submission",
        [
          ["Name", name],
          ["Phone", phone],
          ["Email", email],
          ["Service", service],
          ["Message", message],
        ],
        "Sent via the T&S Traffic Solutions website contact form."
      ),
      submitter: { ...splitName(name), email, phone },
    });

    return NextResponse.json(
      { message: "Form submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending contact form notification:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}

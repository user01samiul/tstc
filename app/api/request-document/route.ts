import { NextResponse } from "next/server";
import { buildAdminEmail, notifyAdmins } from "@/lib/ghl";

type RequestType = "aboriginal-engagement" | "capability-statement";

const REQUEST_META: Record<RequestType, { label: string; subject: string }> = {
  "aboriginal-engagement": {
    label: "Aboriginal Engagement Strategy",
    subject: "New Aboriginal Engagement Strategy Request",
  },
  "capability-statement": {
    label: "Capability Statement",
    subject: "New Capability Statement Request",
  },
};

export async function POST(request: Request) {
  try {
    const { email, type } = (await request.json()) as {
      email?: string;
      type?: RequestType;
    };

    if (!email || !type || !REQUEST_META[type]) {
      return NextResponse.json(
        { error: "Email and a valid request type are required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    const meta = REQUEST_META[type];

    await notifyAdmins({
      formType: "request-document",
      recipients:
        process.env.REQUEST_DOCUMENT_RECIPIENTS ||
        "Taj@tstc.com.au,Saadat@tstc.com.au",
      subject: meta.subject,
      html: buildAdminEmail(
        meta.subject,
        [
          ["Document", meta.label],
          ["Requester email", email],
        ],
        "Please send the requested document to the email above."
      ),
      submitter: { email },
    });

    return NextResponse.json(
      { message: "Request submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending request-document notification:", error);
    return NextResponse.json(
      { error: "Failed to send request" },
      { status: 500 }
    );
  }
}

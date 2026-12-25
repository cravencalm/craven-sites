import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/site";

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "2d643669-f5db-4141-8964-748d7e0953ab";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New Craven Sites Enquiry from ${name}`,
        from_name: "Craven Sites Website",
        replyto: email,
        name,
        email,
        message,
      }),
    });

    const data = (await upstream.json()) as { success?: boolean; message?: string };

    if (!upstream.ok || !data.success) {
      return NextResponse.json(
        {
          error:
            data.message ||
            `Unable to send your message right now. Please email ${SITE_CONFIG.email}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thanks for getting in touch — we'll get back to you shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: `Unable to send your message right now. Please email ${SITE_CONFIG.email}.` },
      { status: 500 }
    );
  }
}

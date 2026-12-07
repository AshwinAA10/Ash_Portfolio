import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please enter a message of at least 10 characters." },
        { status: 400 }
      );
    }

    /**
     * TODO: Connect your email delivery provider (e.g. Resend, Postmark, or Nodemailer)
     * or set `portfolio.contact.formEndpoint` in /data/portfolio.ts to your Formspree URL.
     *
     * Example with Resend:
     * const res = await fetch("https://api.resend.com/emails", {
     *   method: "POST",
     *   headers: {
     *     Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
     *     "Content-Type": "application/json",
     *   },
     *   body: JSON.stringify({
     *     from: "Portfolio <onboarding@resend.dev>",
     *     to: ["ashwinaa1006@gmail.com"],
     *     subject: `Portfolio inquiry from ${name}`,
     *     reply_to: email,
     *     text: message,
     *   }),
     * });
     */
    console.info("Contact form submission received:", {
      name,
      email,
      messageLength: message.length,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

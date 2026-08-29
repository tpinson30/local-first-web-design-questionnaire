import { NextResponse } from "next/server";
import { Resend } from "resend";
import { STUDIO } from "@/lib/questionnaire/studio-config";

const MAX_TEXT_LENGTH = 50_000;

function isValidBody(body: unknown): body is { text: string } {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return typeof b.text === "string" && b.text.trim().length > 0 && b.text.length <= MAX_TEXT_LENGTH;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidBody(body)) {
    return NextResponse.json({ ok: false, error: "No answers to send." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.QUESTIONNAIRE_NOTIFICATION_EMAIL;
  const fromEmail = process.env.QUESTIONNAIRE_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey || !notifyEmail) {
    console.error(
      "[questionnaire] missing configuration:",
      !apiKey ? "RESEND_API_KEY" : null,
      !notifyEmail ? "QUESTIONNAIRE_NOTIFICATION_EMAIL" : null,
    );
    return NextResponse.json(
      { ok: false, error: "Questionnaire submissions aren't configured yet. Please try Download instead." },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);
  const firstLine = body.text.split("\n")[0]?.trim();
  const subject = `Website questionnaire${firstLine ? " — " + firstLine : ""}`;

  try {
    const { error } = await resend.emails.send({
      from: `${STUDIO.name} <${fromEmail}>`,
      to: [notifyEmail],
      subject,
      // Plain text only — the body is free-form client answers, so no HTML
      // rendering step that could turn stray input into markup.
      text: body.text,
    });

    if (error) {
      console.error("[questionnaire] Resend API error:", error.name, error.message);
      return NextResponse.json(
        { ok: false, error: "Couldn't send your answers right now. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("[questionnaire] unexpected error sending email:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { ok: false, error: "Couldn't send your answers right now. Please try again." },
      { status: 500 },
    );
  }
}

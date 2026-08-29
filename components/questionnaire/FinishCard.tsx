"use client";

import { useState } from "react";
import type { QuestionnaireData, FormState } from "@/lib/questionnaire/types";
import { buildAnswersText, firstShortTextAnswer, slugifyBusinessName } from "@/lib/questionnaire/format";

export function FinishCard({
  data,
  state,
  savedAt,
  saveFailed,
  onReset,
  onToast,
}: {
  data: QuestionnaireData;
  state: FormState;
  savedAt: Date | null;
  saveFailed: boolean;
  onReset: () => void;
  onToast: (message: string) => void;
}) {
  const [sending, setSending] = useState(false);

  const savedNote = saveFailed
    ? "Heads up: this browser won't save your progress, so finish in one go or download as you work."
    : savedAt
      ? `Saved in this browser at ${savedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`
      : " ";

  async function handleSend() {
    const text = buildAnswersText(data, state);
    setSending(true);
    try {
      const res = await fetch("/api/questionnaire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) {
        onToast(body.error || "Couldn't send your answers. Try Download instead.");
        return;
      }
      onToast("Sent — thanks! I'll be in touch.");
    } catch {
      onToast("Couldn't send your answers. Try Download instead.");
    } finally {
      setSending(false);
    }
  }

  function handleDownload() {
    const text = buildAnswersText(data, state);
    const businessName = firstShortTextAnswer(data, state);
    const filename = `${slugifyBusinessName(businessName || "questionnaire")}-website-questionnaire.txt`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    onToast("Downloaded — please email it over");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(buildAnswersText(data, state));
      onToast("Copied — paste it into an email");
    } catch {
      onToast("Couldn't copy. Try Download instead");
    }
  }

  function handleClear() {
    if (confirm("This deletes every answer on this device. Continue?")) {
      onReset();
    }
  }

  return (
    <section className="card" id="finish">
      <div className="head">
        <h3>Send your answers</h3>
      </div>
      <p className="blurb">
        Emailing sends your answers straight to me. Downloading or copying gives you a backup copy to keep or send
        yourself.
      </p>
      <div className="actions">
        <button className="btn primary" onClick={handleSend} disabled={sending}>
          {sending ? "Sending…" : "Email my answers"}
        </button>
        <button className="btn" onClick={handleDownload}>
          Download as a file
        </button>
        <button className="btn" onClick={handleCopy}>
          Copy to clipboard
        </button>
        <button className="btn" onClick={() => window.print()}>
          Save as PDF
        </button>
      </div>
      <p className="saved">{savedNote}</p>
      <p className="saved">
        <a href="#" style={{ color: "var(--muted)" }} onClick={(e) => (e.preventDefault(), handleClear())}>
          Clear everything and start over
        </a>
      </p>
    </section>
  );
}

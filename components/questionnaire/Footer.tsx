import { STUDIO } from "@/lib/questionnaire/studio-config";

export function Footer() {
  return (
    <footer>
      {STUDIO.name} &middot;{" "}
      <a href={`mailto:${STUDIO.email}`} style={{ color: "var(--teal)" }}>
        {STUDIO.email}
      </a>
    </footer>
  );
}

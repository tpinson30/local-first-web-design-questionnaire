"use client";

import { useState } from "react";

export type JumpSection = { id: string; title: string; done: number; total: number };

export function TopBar({
  percent,
  sections,
  onSend,
}: {
  percent: number;
  sections: JumpSection[];
  onSend: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bar">
      <div className="bar-in">
        <span className="pct">{percent}%</span>
        <div className="track">
          <div className="fill" style={{ width: `${percent}%` }} />
        </div>
        <button className="btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          Sections
        </button>
        <button className="btn primary" onClick={onSend}>
          Send
        </button>
      </div>
      <nav className={open ? "open" : undefined} id="jump" aria-label="Jump to section">
        <ol>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#sec-${s.id}`} onClick={() => setOpen(false)}>
                {s.title}
                <span>
                  {s.done}/{s.total}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

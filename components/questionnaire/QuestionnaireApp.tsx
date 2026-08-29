"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import type { QuestionnaireData } from "@/lib/questionnaire/types";
import { useQuestionnaireState } from "@/lib/questionnaire/useQuestionnaireState";
import { useProgress } from "@/lib/questionnaire/useProgress";
import { isSectionVisible } from "@/lib/questionnaire/visibility";
import { TopBar, type JumpSection } from "./TopBar";
import { Hero } from "./Hero";
import { PartSection } from "./PartSection";
import { FinishCard } from "./FinishCard";
import { Footer } from "./Footer";
import { Toast } from "./Toast";

export function QuestionnaireApp({ data }: { data: QuestionnaireData }) {
  const { state, dispatch, savedAt, saveFailed, reset } = useQuestionnaireState();
  const { percent, bySection } = useProgress(data, state);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const finishRef = useRef<HTMLDivElement | null>(null);

  const showToast = useCallback((message: string) => {
    clearTimeout(toastTimer.current);
    setToastMessage(message);
    toastTimer.current = setTimeout(() => setToastMessage(null), 2600);
  }, []);

  const jumpSections: JumpSection[] = useMemo(
    () =>
      data.parts.flatMap((part) =>
        part.sections
          .filter((s) => isSectionVisible(s, state.types))
          .map((s) => ({
            id: s._id,
            title: s.title,
            done: bySection[s._id]?.done ?? 0,
            total: bySection[s._id]?.total ?? 0,
          })),
      ),
    [data.parts, state.types, bySection],
  );

  return (
    <div className="webq">
      <TopBar
        percent={percent}
        sections={jumpSections}
        onSend={() => finishRef.current?.scrollIntoView({ behavior: "smooth" })}
      />

      <div className="wrap">
        <Hero />

        <main>
          {data.parts.map((part) => (
            <PartSection key={part._id} part={part} businessTypes={data.businessTypes} state={state} dispatch={dispatch} />
          ))}
        </main>

        <div ref={finishRef}>
          <FinishCard data={data} state={state} savedAt={savedAt} saveFailed={saveFailed} onReset={reset} onToast={showToast} />
        </div>

        <Footer />
      </div>
      <Toast message={toastMessage} />
    </div>
  );
}

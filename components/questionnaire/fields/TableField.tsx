"use client";

import { useState } from "react";
import type { TableItem, FieldAnswer } from "@/lib/questionnaire/types";
import type { FormAction } from "@/lib/questionnaire/reducer";

export function TableField({
  fieldId,
  item,
  answer,
  dispatch,
}: {
  fieldId: string;
  item: TableItem;
  answer: FieldAnswer | undefined;
  dispatch: React.Dispatch<FormAction>;
}) {
  const savedRows = answer?.rows ?? [];
  const [rowCount, setRowCount] = useState(() => Math.max(item.initialRows, savedRows.length));

  return (
    <div className="q">
      <label className="qt">
        {item.prompt}
        {item.hint ? <span className="hint">{item.hint}</span> : null}
      </label>
      <div className="tbl">
        {Array.from({ length: rowCount }).map((_, rowIndex) => (
          <div className="trow" key={rowIndex}>
            {item.columns.map((col, colIndex) => (
              <input
                key={col}
                type="text"
                placeholder={col}
                aria-label={col}
                value={savedRows[rowIndex]?.[colIndex] ?? ""}
                onChange={(e) =>
                  dispatch({ kind: "setTableCell", key: fieldId, rowIndex, colIndex, value: e.target.value })
                }
              />
            ))}
          </div>
        ))}
      </div>
      <button type="button" className="btn addrow" onClick={() => setRowCount((n) => n + 1)}>
        + Add another row
      </button>
    </div>
  );
}

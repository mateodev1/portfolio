import type { CSSProperties } from "react";
import { buildCodeLineRows } from "@/lib/codeLines";

/**
 * Decorative rows of code-like lines that drift horizontally behind a section.
 * The parent must be `relative overflow-hidden`.
 */
export const CodeLinesBackground = ({ seed, rows }: { seed: number; rows: number }) => (
  <div aria-hidden="true" data-code-lines className="code-lines">
    {buildCodeLineRows(seed, rows).map(({ pills, duration, reverse }, rowIndex) => (
      <div key={rowIndex} className="code-lines__row">
        <div
          className="code-lines__track"
          style={
            {
              "--duration": `${duration}s`,
              "--direction": reverse ? "reverse" : "normal",
            } as CSSProperties
          }
        >
          {/* Rendered twice so a -50% shift loops without a visible jump. */}
          {[...pills, ...pills].map(({ width, color, opacity }, pillIndex) => (
            <span
              key={pillIndex}
              className="code-lines__pill"
              style={{ width, background: color, opacity }}
            />
          ))}
        </div>
      </div>
    ))}
  </div>
);

/**
 * MoodUndo — "Entry removed. Undo" for a few seconds after deleting a mood
 * entry. Same contract as the Habit / Cycle strips.
 */

import { Undo2, X } from "lucide-react";

import { UNDO_WINDOW_MS, type Undoable } from "@/lib/undo";
import "@/styles/mood.css";

export function MoodUndo({
  undoable,
  onUndo,
  onDismiss,
}: {
  undoable: Undoable | null;
  onUndo: () => void;
  onDismiss: () => void;
}) {
  if (!undoable) return null;
  return (
    <div
      key={undoable.id}
      className="mood-undo"
      role="status"
      aria-live="polite"
      data-testid="mood-undo"
      style={{ ["--mood-undo-ms" as string]: `${UNDO_WINDOW_MS}ms` }}
    >
      <span className="min-w-0 truncate">{undoable.message}</span>
      <button
        type="button"
        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
        onClick={onUndo}
        data-testid="mood-undo-button"
      >
        <Undo2 className="size-3.5" aria-hidden />
        Undo
      </button>
      <button
        type="button"
        className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Dismiss"
        onClick={onDismiss}
      >
        <X className="size-3.5" aria-hidden />
      </button>
      <span className="mood-undo__bar" aria-hidden />
    </div>
  );
}

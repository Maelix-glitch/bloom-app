/**
 * HistoryTable — everything logged, with the computed length since the
 * previous entry and a flag on any gap the averaging logic refused to trust.
 * Delete and clear are both two-step (no modal, no accidental wipe).
 */

import { memo, useState } from "react";
import { Download, Eye, EyeOff, Pencil, Trash2, TriangleAlert, Upload } from "lucide-react";

import { Button, Card, SectionHead } from "./primitives";
import {
  formatDate,
  formatDateShort,
  type CycleAnalysis,
  type PeriodLog,
} from "@/lib/cycle/predict";

function HistoryTableImpl({
  analysis,
  logs,
  disabled = false,
  onEdit,
  onDelete,
  onToggleExcluded,
  onClearAll,
  onExport,
  onImport,
  storedOn = "device",
}: {
  analysis: CycleAnalysis;
  logs: PeriodLog[];
  disabled?: boolean;
  onEdit: (log: PeriodLog) => void;
  onDelete: (id: string) => void;
  /** "Exclude from calculations" — the record stays; the maths skips it. */
  onToggleExcluded?: ((log: PeriodLog) => void) | undefined;
  onClearAll: () => void;
  onExport?: () => void;
  /** B8 — paste or drop history from another app. */
  onImport?: (() => void) | undefined;
  /** Where these entries live right now — the footer says so honestly. */
  storedOn?: "device" | "account" | undefined;
}) {
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const ordered = [...logs].sort((a, b) => b.start.localeCompare(a.start));
  const gapFor = (id: string) => analysis.gaps.find((g) => g.toId === id) ?? null;

  return (
    <Card>
      <SectionHead
        title="Every entry you've logged"
        note="Lengths marked as not counted stay out of the average, too short or too long to be a real cycle, or a cycle you excluded yourself (illness, travel, stress). Fix the gap, or include the cycle again, and the average corrects itself."
        aside={
          onExport || onImport ? (
            <span className="flex flex-wrap items-center gap-[var(--space-2)]">
              {onImport ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onImport}
                  disabled={disabled}
                  data-testid="cycle-import-open"
                >
                  <Upload size={13} aria-hidden />
                  Import history
                </Button>
              ) : null}
              {onExport ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onExport}
                  disabled={disabled || logs.length === 0}
                >
                  <Download size={13} aria-hidden />
                  Export CSV
                </Button>
              ) : null}
            </span>
          ) : null
        }
      />

      {ordered.length === 0 ? (
        <p className="mt-[var(--space-4)] rounded-[var(--ci-radius-md)] border border-dashed px-[var(--space-4)] py-[var(--space-6)] text-center text-[length:var(--text-support)] ci-muted ci-hair">
          Nothing logged yet. Add your first period above and this table fills in, the second entry
          is where predictions begin.
        </p>
      ) : (
        <>
          {/* table on wider screens */}
          <div className="ci-scroll mt-[var(--space-4)] hidden overflow-x-auto md:block">
            <table className="ci-table">
              <thead>
                <tr>
                  <th scope="col">Started</th>
                  <th scope="col">Length since previous</th>
                  <th scope="col">Flow</th>
                  <th scope="col">Notes</th>
                  <th scope="col" className="text-right">
                    <span className="ci-sr">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {ordered.map((entry) => {
                  const gap = gapFor(entry.id);
                  const isFirst = !gap;
                  return (
                    <tr key={entry.id} className={gap && !gap.plausible ? "is-anomaly" : undefined}>
                      <td>
                        <span className="font-medium" style={{ color: "var(--ci-text)" }}>
                          {formatDate(entry.start)}
                        </span>
                        {entry.end ? (
                          <span className="mt-[var(--space-1)] block text-[length:var(--text-caption)] ci-muted">
                            {formatDateShort(entry.start)} - {formatDateShort(entry.end)}
                          </span>
                        ) : (
                          <span className="mt-[var(--space-1)] block text-[length:var(--text-caption)] ci-muted">
                            no last day logged
                          </span>
                        )}
                        {entry.excluded ? (
                          <span
                            className="ci-badge mt-[var(--space-2)]"
                            data-testid="cycle-excluded-badge"
                            title="Kept in your history, left out of your averages and predictions. Include it again any time."
                          >
                            excluded from averages
                          </span>
                        ) : null}
                      </td>
                      <td>
                        {isFirst ? (
                          <span className="ci-muted">first entry</span>
                        ) : gap && !gap.plausible ? (
                          <span
                            className="inline-flex items-center gap-[var(--space-2)] text-[length:var(--text-support)]"
                            style={{ color: "var(--ci-ovulation)" }}
                            title={gap.reason ?? undefined}
                          >
                            <TriangleAlert size={13} aria-hidden />
                            {gap.days}d, not counted
                          </span>
                        ) : (
                          <span className="ci-num">{gap?.days}d</span>
                        )}
                      </td>
                      <td className="capitalize">
                        {entry.flow ?? <span className="ci-muted">-</span>}
                      </td>
                      <td className="max-w-[220px]">
                        {entry.notes ? (
                          <span className="line-clamp-2" title={entry.notes}>
                            {entry.notes}
                          </span>
                        ) : (
                          <span className="ci-muted">-</span>
                        )}
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-[var(--space-1)]">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEdit(entry)}
                            disabled={disabled}
                            aria-label={`Edit the period starting ${formatDate(entry.start)}`}
                          >
                            <Pencil size={13} aria-hidden />
                            Edit
                          </Button>
                          {onToggleExcluded ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onToggleExcluded(entry)}
                              disabled={disabled}
                              aria-label={
                                entry.excluded
                                  ? `Include the period starting ${formatDate(entry.start)} in your averages again`
                                  : `Exclude the period starting ${formatDate(entry.start)} from your averages`
                              }
                              title={
                                entry.excluded
                                  ? "Include in your averages again"
                                  : "This cycle was illness, travel or stress? Keep the record, leave it out of your averages"
                              }
                              data-testid="cycle-exclude-toggle"
                            >
                              {entry.excluded ? (
                                <Eye size={13} aria-hidden />
                              ) : (
                                <EyeOff size={13} aria-hidden />
                              )}
                              {entry.excluded ? "Include" : "Exclude"}
                            </Button>
                          ) : null}
                          {confirmId === entry.id ? (
                            <span className="flex items-center gap-[var(--space-1)]">
                              <Button
                                variant="danger"
                                size="sm"
                                disabled={disabled}
                                onClick={() => {
                                  onDelete(entry.id);
                                  setConfirmId(null);
                                }}
                              >
                                Delete
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => setConfirmId(null)}>
                                Keep
                              </Button>
                            </span>
                          ) : (
                            <Button
                              variant="ghost"
                              size="sm"
                              disabled={disabled}
                              onClick={() => setConfirmId(entry.id)}
                              aria-label={`Delete the period starting ${formatDate(entry.start)}`}
                            >
                              <Trash2 size={13} aria-hidden />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* stacked on mobile */}
          <ul className="mt-[var(--space-4)] space-y-[var(--space-3)] md:hidden">
            {ordered.map((entry) => {
              const gap = gapFor(entry.id);
              return (
                <li
                  key={entry.id}
                  className="rounded-[var(--ci-radius-md)] border px-[var(--space-3)] py-[var(--space-3)] ci-hair"
                  style={
                    gap && !gap.plausible
                      ? { background: "color-mix(in oklab, var(--ci-ovulation) 7%, transparent)" }
                      : undefined
                  }
                >
                  <div className="flex items-baseline justify-between gap-[var(--space-3)]">
                    <p className="text-[length:var(--text-callout)] font-medium">{formatDate(entry.start)}</p>
                    {gap ? (
                      gap.plausible ? (
                        <p className="ci-num text-[length:var(--text-caption)] ci-soft">{gap.days}d cycle</p>
                      ) : (
                        <p
                          className="flex items-center gap-[var(--space-2)] text-[length:var(--text-caption)]"
                          style={{ color: "var(--ci-ovulation)" }}
                        >
                          <TriangleAlert size={12} aria-hidden />
                          {gap.days}d, not counted
                        </p>
                      )
                    ) : (
                      <p className="text-[length:var(--text-caption)] ci-muted">first entry</p>
                    )}
                  </div>
                  <div className="mt-[var(--space-2)] flex flex-wrap items-center gap-x-[var(--space-3)] gap-y-[var(--space-1)] text-[length:var(--text-caption)] ci-muted">
                    {entry.end ? (
                      <span>
                        {formatDateShort(entry.start)} - {formatDateShort(entry.end)}
                      </span>
                    ) : (
                      <span>no last day logged</span>
                    )}
                    {entry.flow ? <span className="capitalize">{entry.flow}</span> : null}
                    {entry.excluded ? (
                      <span className="ci-badge" data-testid="cycle-excluded-badge">
                        excluded from averages
                      </span>
                    ) : null}
                    {entry.notes ? (
                      <span className="line-clamp-2 basis-full">{entry.notes}</span>
                    ) : null}
                  </div>
                  <div className="mt-[var(--space-3)] flex items-center gap-[var(--space-1)]">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(entry)}
                      disabled={disabled}
                    >
                      <Pencil size={12} aria-hidden />
                      Edit
                    </Button>
                    {onToggleExcluded ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onToggleExcluded(entry)}
                        disabled={disabled}
                        data-testid="cycle-exclude-toggle"
                      >
                        {entry.excluded ? (
                          <Eye size={12} aria-hidden />
                        ) : (
                          <EyeOff size={12} aria-hidden />
                        )}
                        {entry.excluded ? "Include" : "Exclude"}
                      </Button>
                    ) : null}
                    {confirmId === entry.id ? (
                      <>
                        <Button
                          variant="danger"
                          size="sm"
                          disabled={disabled}
                          onClick={() => {
                            onDelete(entry.id);
                            setConfirmId(null);
                          }}
                        >
                          Delete
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setConfirmId(null)}>
                          Keep
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={disabled}
                        onClick={() => setConfirmId(entry.id)}
                      >
                        <Trash2 size={12} aria-hidden />
                        Delete
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {ordered.length > 0 ? (
        <div className="mt-[var(--space-4)] flex flex-wrap items-center justify-between gap-[var(--space-3)] border-t pt-[var(--space-4)] ci-hair">
          <p className="text-[length:var(--text-caption)] ci-muted">
            {ordered.length} {ordered.length === 1 ? "entry" : "entries"} ·{" "}
            {storedOn === "account" ? "on your account" : "stored on this device"}
          </p>
          {confirmClear ? (
            <span className="flex flex-wrap items-center gap-[var(--space-2)]">
              <span className="text-[length:var(--text-caption)] ci-soft">Delete all {ordered.length} entries?</span>
              <Button
                variant="danger"
                size="sm"
                disabled={disabled}
                onClick={() => {
                  onClearAll();
                  setConfirmClear(false);
                }}
              >
                Yes, clear everything
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setConfirmClear(false)}>
                Cancel
              </Button>
            </span>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              disabled={disabled}
              onClick={() => setConfirmClear(true)}
            >
              <Trash2 size={13} aria-hidden />
              Clear all data
            </Button>
          )}
        </div>
      ) : null}
    </Card>
  );
}

export const HistoryTable = memo(HistoryTableImpl);

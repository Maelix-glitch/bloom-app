import { useMemo, useState } from "react";
import { Lock, Search } from "lucide-react";
import { useEntitlement } from "@/hooks/useEntitlement";
import { fmtInt } from "@/lib/format";
import {
  REFERENCE_FOODS,
  labelledFoodNutrients,
  provenanceLabel,
  referenceDataStamp,
  searchReferenceFoods,
  type Food,
  type Nutrients,
} from "@/lib/nutrition";
import { indexLockLine, recipeCardsCopy } from "@/lib/reasons";

/**
 * The Larder Index (M-293, the Recipe Cards' database card): the
 * reference library as a searchable ledger — every food the planner
 * composes from, with its source named on its row, and a detail
 * panel that states the selected food's measured values with their
 * provenance. The browsing gate is the owner's decision (2026-11-30,
 * carried by this redesign): the FULL index is Premium Plus; every
 * other tier browses a limited opening and reads the honest lock
 * line — while plans keep composing from all of it for every tier.
 * An entitlement that cannot be read never limits the browse (the
 * house rule: an unread gate opens, it never blocks).
 *
 * Values are the library's own per-100 g figures, rendered only
 * where the source reports them — an absent nutrient is left
 * absent, never zeroed (the paneer detail's standing rule).
 */

const LIMITED_COUNT = 8;
const FULL_COUNT = 40;

/** The detail panel's nutrient rows, in the preview's order. A row
 *  renders only when the source reports the value. Values are read
 *  through the lib's labelled bundle (labelledFoodNutrients) — the
 *  surface never reads a per-100 g profile directly (the nutrition
 *  guard's standing rule). */
const DETAIL_ROWS: {
  label: string;
  read: (n: Nutrients) => number | undefined;
  unit: string;
}[] = [
  { label: "Energy", read: (n) => n.kcal, unit: "kcal" },
  { label: "Protein", read: (n) => n.proteinG, unit: "g" },
  { label: "Carbohydrate", read: (n) => n.carbsG, unit: "g" },
  { label: "Fat", read: (n) => n.fatG, unit: "g" },
  { label: "Fibre", read: (n) => n.fibreG, unit: "g" },
  { label: "Calcium", read: (n) => n.calciumMg, unit: "mg" },
  { label: "Potassium", read: (n) => n.potassiumMg, unit: "mg" },
  { label: "Magnesium", read: (n) => n.magnesiumMg, unit: "mg" },
  { label: "Sodium", read: (n) => n.sodiumMg, unit: "mg" },
  { label: "Iron", read: (n) => n.ironMg, unit: "mg" },
  { label: "Vitamin C", read: (n) => n.vitaminCMg, unit: "mg" },
];

function fmtValue(n: number): string {
  return Number.isInteger(n) ? fmtInt(n) : String(Math.round(n * 10) / 10);
}

export function FoodIndexSection() {
  const entitlement = useEntitlement();
  const limited =
    entitlement.kind === "ready" &&
    entitlement.entitlement.tier !== "premium_plus";
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const rows = useMemo(() => {
    const limit = limited ? LIMITED_COUNT : FULL_COUNT;
    const q = query.trim();
    return q ? searchReferenceFoods(q, limit) : REFERENCE_FOODS.slice(0, limit);
  }, [query, limited]);

  const detail = useMemo<Food | null>(() => {
    if (selectedId) {
      const hit = REFERENCE_FOODS.find((f) => f.id === selectedId);
      if (hit) return hit;
    }
    /* The preview's standing detail is the paneer — the library's
       one CoFID food — so the provenance story opens on it. */
    return REFERENCE_FOODS.find((f) => f.provenance.kind === "cofid") ?? rows[0] ?? null;
  }, [selectedId, rows]);

  return (
    <section
      className="nut-card nut-rise section rc-card rc-card--light rc-index"
      aria-label="The food index"
    >
      <span className="rc-tab rc-tab--s" aria-hidden="true">
        INDEX
      </span>
      <span className="rc-wkicker">
        {recipeCardsCopy.indexKicker} · {fmtInt(REFERENCE_FOODS.length)} foods
      </span>
      <h3 className="rc-index__title">The larder index</h3>
      <label className="rc-index__search">
        <Search className="size-4" aria-hidden />
        <span className="sr-only">Search the food index</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the index: try paneer, quark, yogurt…"
        />
      </label>

      <ul className="rc-index__rows">
        {rows.map((food) => {
          const labelled = labelledFoodNutrients(food);
          return (
            <li key={food.id}>
              <button
                type="button"
                className={`rc-irow${detail?.id === food.id ? " is-on" : ""}`}
                aria-pressed={detail?.id === food.id}
                onClick={() => setSelectedId(food.id)}
              >
                <span className="rc-irow__name">{food.name}</span>
                <span className="rc-irow__src">{provenanceLabel(food.provenance)}</span>
                <span className="rc-irow__fig tabular-nums">
                  {fmtInt(Math.round(labelled.nutrients.kcal))} kcal ·{" "}
                  {fmtValue(labelled.nutrients.proteinG)} g protein
                </span>
              </button>
            </li>
          );
        })}
        {rows.length === 0 ? (
          <li className="rc-index__empty">No food in the index matches that search.</li>
        ) : null}
      </ul>

      {limited ? (
        <p className="rc-lockrow">
          <Lock className="size-3.5" aria-hidden />{" "}
          {indexLockLine(fmtInt(REFERENCE_FOODS.length))}
        </p>
      ) : null}

      {detail ? (
        <div className="rc-detail">
          <div className="rc-detail__head">
            <div>
              <h4>{detail.name}</h4>
              <p>
                {provenanceLabel(detail.provenance)} · {recipeCardsCopy.basisLine}.
              </p>
            </div>
            <div className="rc-detail__big tabular-nums">
              {fmtInt(Math.round(labelledFoodNutrients(detail).nutrients.kcal))}{" "}
              <span className="rc-u">kcal</span>
            </div>
          </div>
          <dl className="rc-dgrid">
            {DETAIL_ROWS.map((row) => {
              const value = row.read(labelledFoodNutrients(detail).nutrients);
              if (value === undefined) return null;
              return (
                <div key={row.label} className="rc-dcell">
                  <dt>{row.label}</dt>
                  <dd className="tabular-nums">
                    {fmtValue(value)} {row.unit}
                  </dd>
                </div>
              );
            })}
          </dl>
          <p className="rc-detail__prov">
            Provenance: {provenanceLabel(detail.provenance)} ·{" "}
            {referenceDataStamp(detail)} · {recipeCardsCopy.detailProvenanceTail}
          </p>
        </div>
      ) : null}
    </section>
  );
}

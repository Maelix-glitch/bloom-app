import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { BLOOM_ACCENTS, normalizeAccent } from "./types";

/**
 * M-271 — the accent the client can send must be an accent the database
 * accepts. M-225 retired "violet" in the client (normalizeAccent maps it
 * to "gold") but the profiles_accent_allowed check constraint kept the
 * old set, so every profile save from an account still storing "violet"
 * sent accent = 'gold' and died on the constraint — name, handle and bio
 * unsaved with it. This pin reads the migrations the way the database
 * ends up: the LAST definition of the constraint wins, and it must permit
 * exactly the client's accent set.
 */

const MIGRATIONS = join(process.cwd(), "supabase/migrations");

function effectiveAccentSet(): Set<string> {
  const files = readdirSync(MIGRATIONS)
    .filter((name) => name.endsWith(".sql"))
    .sort();
  let allowed: Set<string> | null = null;
  for (const file of files) {
    const sql = readFileSync(join(MIGRATIONS, file), "utf8");
    const pattern =
      /profiles_accent_allowed\s+check\s*\(\s*accent\s+in\s*\(([^)]*)\)\s*\)/gi;
    for (const match of sql.matchAll(pattern)) {
      allowed = new Set(
        [...match[1]!.matchAll(/'([^']+)'/g)].map((m) => m[1]!),
      );
    }
  }
  if (!allowed) throw new Error("profiles_accent_allowed not found in migrations");
  return allowed;
}

describe("profile accent: client set vs database constraint (M-271)", () => {
  it("the newest profiles_accent_allowed definition permits exactly BLOOM_ACCENTS", () => {
    expect(effectiveAccentSet()).toEqual(new Set(BLOOM_ACCENTS));
  });

  it("the accent a legacy violet profile resolves to is writable", () => {
    const resolved = normalizeAccent("violet");
    expect(resolved).toBe("gold");
    expect(effectiveAccentSet().has(resolved)).toBe(true);
  });

  it("every accent the editor can send round-trips and is permitted", () => {
    const allowed = effectiveAccentSet();
    for (const accent of BLOOM_ACCENTS) {
      expect(normalizeAccent(accent)).toBe(accent);
      expect(allowed.has(accent)).toBe(true);
    }
  });
});

import assert from "node:assert/strict";
import test from "node:test";

import type { SpanOut } from "../api.ts";
import { computeTimeBounds, timelinePosition } from "../span-timing.ts";

function makeSpan(id: string, started_at: string, duration_ms: number): SpanOut {
  return {
    id,
    run_id: "r1",
    parent_id: null,
    type: "tool",
    name: id,
    input: {},
    output: null,
    error: null,
    started_at,
    duration_ms,
    fingerprint: null,
  };
}

test("keeps initial and final zero-duration markers visible inside the track", () => {
  const initial = makeSpan("start", "2026-01-01T00:00:00.000Z", 0);
  const middle = makeSpan("work", "2026-01-01T00:00:00.200Z", 600);
  const final = makeSpan("end", "2026-01-01T00:00:01.000Z", 0);
  const bounds = computeTimeBounds([initial, middle, final]);

  const startPos = timelinePosition(initial, bounds);
  assert.equal(startPos.offsetPct, 0);
  assert.equal(startPos.widthPct, 0.6);
  assert.ok(startPos.offsetPct + startPos.widthPct <= 100);

  const endPos = timelinePosition(final, bounds);
  assert.equal(endPos.widthPct, 0.6);
  assert.ok(endPos.offsetPct + endPos.widthPct <= 100);
  assert.ok(endPos.offsetPct >= 0);
});

test("preserves ordinary span widths without overflowing the track", () => {
  const first = makeSpan("a", "2026-01-01T00:00:00.000Z", 250);
  const second = makeSpan("b", "2026-01-01T00:00:00.500Z", 500);
  const bounds = computeTimeBounds([first, second]);

  const posA = timelinePosition(first, bounds);
  assert.equal(posA.offsetPct, 0);
  assert.equal(posA.widthPct, 25);

  const posB = timelinePosition(second, bounds);
  assert.equal(posB.offsetPct, 50);
  assert.equal(posB.widthPct, 50);
  assert.ok(posB.offsetPct + posB.widthPct <= 100);
});

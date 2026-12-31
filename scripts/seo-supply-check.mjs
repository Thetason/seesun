#!/usr/bin/env node
// Watchdog for the writing routine. The routine reports its own trouble, but only
// when it runs and only as a push nobody has to act on: from 2026-12-29 it idled for
// three days on an empty backlog. This runs outside it and fails loudly instead.
// Exit 1 = publishing has stopped or is about to.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MAX_QUIET_DAYS = 2;

const guides = readFileSync(resolve(ROOT, "src/lib/content/guides.ts"), "utf8");
const backlog = JSON.parse(readFileSync(resolve(ROOT, "src/lib/content/backlog.json"), "utf8"));

const written = new Set([...guides.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]));
const pending = backlog.guides.filter((t) => !written.has(t.slug));
const lastPublished = [...guides.matchAll(/published:\s*"(\d{4}-\d{2}-\d{2})"/g)].map((m) => m[1]).sort().at(-1);

const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
const quietDays = Math.round((Date.parse(today) - Date.parse(lastPublished)) / 86400000);

console.log(`마지막 발행 ${lastPublished} (${quietDays}일 전), 남은 주제 ${pending.length}개`);

const problems = [];
if (pending.length === 0) problems.push("백로그에 남은 주제가 없습니다.");
if (quietDays >= MAX_QUIET_DAYS) problems.push(`${quietDays}일째 새 글이 없습니다.`);

if (problems.length) {
  console.error(problems.join(" "));
  process.exit(1);
}

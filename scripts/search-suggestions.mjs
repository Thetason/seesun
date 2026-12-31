#!/usr/bin/env node
// Keeps the guide backlog tied to what people actually search for.
//   collect     adds this week's Google/Naver autocomplete phrases to search-suggestions.json
//   candidates  prints the phrases no backlog topic has claimed yet
// The backlog ran dry on 2026-12-29 and the writing routine sat idle for three days;
// an earlier self-refill had produced 20 topics with no search phrase behind them.
// Phrases only accumulate, so backlog entries stay verifiable. Stored as
// phrase -> "g" (Google), "n" (Naver) or "gn" (both).

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "src/lib/content/search-suggestions.json");
const BACKLOG = resolve(ROOT, "src/lib/content/backlog.json");

const SEEDS = [
  "노래", "노래 잘", "노래할 때", "노래 부를 때", "노래 연습", "노래 못", "노래 목", "노래 숨",
  "노래방", "노래방 고음", "고음", "고음 낼 때", "고음 연습", "저음", "발성", "발성 연습",
  "발성 교정", "발성법", "보컬", "보컬 트레이닝", "보컬 연습", "호흡", "복식호흡 노래",
  "음정", "박자", "음치", "박치", "목소리", "목소리 톤", "가성", "진성", "두성", "흉성",
  "비성", "믹스보이스", "음역대", "성량", "음색", "삑사리", "음이탈", "바이브레이션",
  "립트릴", "허밍", "축가", "축가 연습", "성대", "목 풀기", "목이 쉬", "창법", "노래 녹음",
  "노래 감정", "노래 발음", "노래 긴장", "노래 자신감", "남자 노래", "여자 노래", "노래 독학",
];

// Second token appended to every seed to reach past the first ten suggestions.
const EXPANDERS = ["", "가", "나", "다", "마", "바", "사", "아", "자", "하", "안", "이유", "방법", "법"];

// Words that are about the voice on their own, and words that need company
// ("진성" is also a dumpling shop, "성대" a university, "가성비" a bargain).
const VOICE = /노래|고음|저음|발성|보컬|음정|박자|음치|박치|목소리|음역|성량|음색|삑사리|음이탈|바이브레이션|립트릴|축가|창법|믹스보이스|복식호흡/;
const AMBIGUOUS = /가성|진성|두성|흉성|비성|성대|호흡|허밍/;
const CONTEXT = /내는|연습|차이|하는 ?법|방법|잘|소리|쓰는|뜻/;
const NOISE = new RegExp(
  [
    "가사", "차트", "다운", "mp3", "유튜브", "악보", "인기", "순위", "tj", "TJ", "금영", "코인", "가격",
    "비용", "알바", "어플", "앱", "사이트", "월드컵", "퀴즈", "아이돌", "학원", "병원", "수술", "게임",
    "피아노", "기타", "드럼", "바이올린", "색소폰", "리코더", "메트로놈", "아르페지오", "작곡", "미디",
    "오토튠", "프로그램", "스피커", "이어폰", "블루투스", "근처", "예약", "강아지", "고양이", "아기",
    "동요", "어린이", "초등", "입시", "대학", "자격증", "채용", "드라마", "영화", "웹툰", "애니",
    "난청", "안검", "사시", "장폐색", "소다", "가성비", "만두", "갈비", "맛집", "해몽", "이불", "원곡",
    "사이렌", "로이드", "디시", "더쿠", "갤러리", "사주", "호흡곤란", "마취", "마스크", "인공호흡",
    "세포", "다이어트", "임신", "공황", "천식", "결절", "폴립", "이비인후과", "단속", "안주", "장부",
    "노래방 기", "제거", "추출", "편집", "자르기", "합치기", "삽입", "저작권", "발매", "ost", "OST",
    "\\d{3,}",
  ].join("|"),
);

export function isVoiceQuery(phrase) {
  if (phrase.length < 4 || phrase.length > 30 || NOISE.test(phrase)) return false;
  return VOICE.test(phrase) || (AMBIGUOUS.test(phrase) && CONTEXT.test(phrase));
}

/** Autocomplete spacing is erratic ("아침 에 노래"), so phrases are compared without spaces. */
export const phraseKey = (s) => String(s).replace(/\s+/g, "");

export function loadPhrases() {
  return JSON.parse(readFileSync(OUT, "utf8"));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/128.0" },
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) return JSON.parse(new TextDecoder("utf-8").decode(await res.arrayBuffer()));
    } catch {
      // retried below
    }
    await sleep(500 * (attempt + 1));
  }
  return null;
}

async function google(q) {
  const data = await getJson(
    `https://suggestqueries.google.com/complete/search?client=firefox&hl=ko&gl=kr&ie=utf-8&oe=utf-8&q=${encodeURIComponent(q)}`,
  );
  return Array.isArray(data?.[1]) ? data[1] : [];
}

async function naver(q) {
  const data = await getJson(
    `https://ac.search.naver.com/nx/ac?q=${encodeURIComponent(q)}&con=0&frm=nv&ans=2&r_format=json&r_enc=UTF-8&r_unicode=0&t_koreng=1&run=2&rev=4&q_enc=UTF-8&st=100`,
  );
  return (data?.items?.[0] ?? []).map((row) => row[0]);
}

async function collect() {
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
  let store = { updated: today, phrases: {} };
  try {
    store = loadPhrases();
  } catch {
    // first run
  }

  const queries = SEEDS.flatMap((seed) => EXPANDERS.map((e) => (e ? `${seed} ${e}` : seed)));
  const answered = { g: 0, n: 0 };
  let added = 0;

  for (const q of queries) {
    const [fromGoogle, fromNaver] = await Promise.all([google(q), naver(q)]);
    for (const [source, results] of [["g", fromGoogle], ["n", fromNaver]]) {
      answered[source] += results.length;
      for (const raw of results) {
        const phrase = String(raw).replace(/\s+/g, " ").trim();
        if (!isVoiceQuery(phrase)) continue;
        const seen = store.phrases[phrase] ?? "";
        if (!seen) added++;
        if (!seen.includes(source)) store.phrases[phrase] = [...seen, source].sort().join("");
      }
    }
    await sleep(120);
  }

  // Both engines answering nothing means we were blocked, not that demand vanished.
  if (answered.g === 0 && answered.n === 0) {
    console.error("자동완성 응답이 전부 비었습니다. 차단 또는 네트워크 문제입니다.");
    process.exit(1);
  }

  store.updated = today;
  store.phrases = Object.fromEntries(Object.entries(store.phrases).sort(([a], [b]) => a.localeCompare(b, "ko")));
  writeFileSync(OUT, JSON.stringify(store).replace(/","/g, '",\n"') + "\n");
  console.log(`검색어 ${Object.keys(store.phrases).length}개 (새로 ${added}개) — 구글 응답 ${answered.g}, 네이버 응답 ${answered.n}`);
}

function candidates() {
  const backlog = JSON.parse(readFileSync(BACKLOG, "utf8"));
  const claimed = new Set();
  for (const topic of [...backlog.guides, ...backlog.parked]) {
    for (const phrase of [topic.keyword, ...(topic.searches ?? [])]) claimed.add(phraseKey(phrase ?? ""));
  }
  const { updated, phrases } = loadPhrases();
  const free = Object.entries(phrases).filter(([phrase]) => !claimed.has(phraseKey(phrase)));
  console.log(`# ${updated} 수집, 아직 어느 주제에도 쓰이지 않은 검색어 ${free.length}개 (gn = 구글·네이버 모두)`);
  for (const [phrase, sources] of free) console.log(`${phrase}\t${sources}`);
}

const command = process.argv[2];
if (command === "collect") await collect();
else if (command === "candidates") candidates();
else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.error("사용법: node scripts/search-suggestions.mjs <collect|candidates>");
  process.exit(1);
}

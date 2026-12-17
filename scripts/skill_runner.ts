import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-pitch-deck",
  "title": "AI Pitch Deck - Create investor-ready fundraising pitch decks | Tạo bài thuyết trình gọi vốn",
  "description": "Create investor-ready fundraising pitch decks. Tạo bài thuyết trình gọi vốn. Target: Fundraising Startups / Startup gọi vốn.",
  "prompts": [
    "Startup đang chuẩn bị gọi vốn vòng Pre-seed, Seed hoặc Series A cần cấu trúc lại toàn bộ bộ slide thuyết trình (10-12 slide)",
    "Founder đã có ý tưởng hoặc số liệu rời rạc nhưng chưa biết cách kể câu chuyện (Storytelling) mạch lạc, chứng minh Why Now và Unit Economics",
    "Cần rà soát, nâng cấp Pitch Deck hiện có trước buổi Demo Day hoặc cuộc họp 1-on-1 với nhà đầu tư"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}

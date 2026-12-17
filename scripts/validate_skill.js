#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };

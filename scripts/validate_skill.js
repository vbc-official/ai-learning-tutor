#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-learning-tutor",
  "title": "AI Learning Tutor - Design adaptive lessons tailored to learner level | Thiết kế bài học theo trình độ người học",
  "description": "Design adaptive lessons tailored to learner level. Thiết kế bài học theo trình độ người học. Target: Students / Học sinh, sinh viên.",
  "prompts": [
    "Người dùng cần thiết kế bài học hoặc lộ trình tự học phù hợp với trình độ hiện tại (mất gốc, trung bình, nâng cao)",
    "Cần giải thích khái niệm khó một cách trực quan, dễ hiểu (Scaffolding & Kỹ thuật Feynman)",
    "Cần tạo bài tập chủ động nhớ lại (Active Recall), câu hỏi trắc nghiệm/tự luận phân tầng theo Thang Bloom và lịch lặp lại ngắt quãng (Spaced Repetition)"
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

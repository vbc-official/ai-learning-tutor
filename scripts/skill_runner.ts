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

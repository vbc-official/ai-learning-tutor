# AI Learning Tutor

> **EN:** Design adaptive lessons tailored to learner level | **VI:** Thiết kế bài học theo trình độ người học
> **Target Users / Đối tượng:** Students / Học sinh, sinh viên | **Group:** Tiềm năng | **Categories:** `Popular, Education`

Design adaptive lessons tailored to learner level. Thiết kế bài học theo trình độ người học.

---

## When to Use / Khi nào sử dụng

- Người dùng cần **thiết kế bài học hoặc lộ trình tự học** phù hợp với trình độ hiện tại (mất gốc, trung bình, nâng cao).
- Cần **giải thích khái niệm khó một cách trực quan, dễ hiểu** (Scaffolding & Kỹ thuật Feynman).
- Cần tạo **bài tập chủ động nhớ lại (Active Recall)**, câu hỏi trắc nghiệm/tự luận phân tầng theo **Thang Bloom** và lịch **lặp lại ngắt quãng (Spaced Repetition)**.
- Cần **chấm bài và phản hồi thích ứng (Adaptive Feedback)** giúp người học tự phát hiện lỗ hổng tư duy thay vì chỉ đưa đáp án.
- Không kích hoạt để làm hộ bài kiểm tra gian lận hoặc xuất đáp án trắc nghiệm hàng loạt không giải thích.

## Workflow / Quy trình thực hiện

1. **Chẩn đoán trình độ (Diagnostic Level Assessment)**
2. **Thiết lập mục tiêu theo Thang Bloom (Bloom's Taxonomy)**
3. **Giảng giải theo tầng & Kỹ thuật Feynman (Scaffolding & Feynman Explanation)**
4. **Thực hành Chủ động nhớ lại & Lặp lại ngắt quãng (Active Recall & Spaced Repetition)**
5. **Phản hồi thích ứng (Adaptive Feedback Rubric)**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-learning-tutor/SKILL.md](./skills/ai-learning-tutor/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-learning-tutor/references/templates.md](./skills/ai-learning-tutor/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-learning-tutor.git
```

### Antigravity (Plugin)
Copy `ai-learning-tutor/` into your plugins directory / Chép thư mục `ai-learning-tutor/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-learning-tutor\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-learning-tutor/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-learning-tutor/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-learning-tutor/SKILL.md` and bilingual templates in `skills/ai-learning-tutor/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng cần thiết kế bài học hoặc lộ trình tự học phù hợp với trình độ hiện tại (mất gốc, trung bình, nâng cao)"*
- *"Cần giải thích khái niệm khó một cách trực quan, dễ hiểu (Scaffolding & Kỹ thuật Feynman)"*
- *"Cần tạo bài tập chủ động nhớ lại (Active Recall), câu hỏi trắc nghiệm/tự luận phân tầng theo Thang Bloom và lịch lặp lại ngắt quãng (Spaced Repetition)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).

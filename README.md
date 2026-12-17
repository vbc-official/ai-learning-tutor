# AI Learning Tutor (`AI-20`)

> **Thiết kế bài học theo trình độ người học.** — Dành cho **Học sinh, sinh viên** | Phân nhóm: **Tiềm năng** | Danh mục: `Popular, Education`

Thiết kế bài học theo trình độ người học.

---

## Khi nào sử dụng (When to Use)

- Người dùng cần **thiết kế bài học hoặc lộ trình tự học** phù hợp với trình độ hiện tại (mất gốc, trung bình, nâng cao).
- Cần **giải thích khái niệm khó một cách trực quan, dễ hiểu** (Scaffolding & Kỹ thuật Feynman).
- Cần tạo **bài tập chủ động nhớ lại (Active Recall)**, câu hỏi trắc nghiệm/tự luận phân tầng theo **Thang Bloom** và lịch **lặp lại ngắt quãng (Spaced Repetition)**.
- Cần **chấm bài và phản hồi thích ứng (Adaptive Feedback)** giúp người học tự phát hiện lỗ hổng tư duy thay vì chỉ đưa đáp án.
- Không kích hoạt để làm hộ bài kiểm tra gian lận hoặc xuất đáp án trắc nghiệm hàng loạt không giải thích.

## Quy trình thực hiện (Workflow)

1. **Chẩn đoán trình độ (Diagnostic Level Assessment)**
2. **Thiết lập mục tiêu theo Thang Bloom (Bloom's Taxonomy)**
3. **Giảng giải theo tầng & Kỹ thuật Feynman (Scaffolding & Feynman Explanation)**
4. **Thực hành Chủ động nhớ lại & Lặp lại ngắt quãng (Active Recall & Spaced Repetition)**
5. **Phản hồi thích ứng (Adaptive Feedback Rubric)**

## Tài liệu bên trong

- [skills/ai-learning-tutor/SKILL.md](./skills/ai-learning-tutor/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-learning-tutor/references/templates.md](./skills/ai-learning-tutor/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-learning-tutor.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-learning-tutor/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-learning-tutor\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-learning-tutor/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-learning-tutor/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).

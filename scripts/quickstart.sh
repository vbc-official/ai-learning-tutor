#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-learning-tutor"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Người dùng cần thiết kế bài học hoặc lộ trình tự học phù hợp với trình độ hiện tại (mất gốc, trung bình, nâng cao)"
  printf '%s\n' "2. Cần giải thích khái niệm khó một cách trực quan, dễ hiểu (Scaffolding & Kỹ thuật Feynman)"
  printf '%s\n' "3. Cần tạo bài tập chủ động nhớ lại (Active Recall), câu hỏi trắc nghiệm/tự luận phân tầng theo Thang Bloom và lịch lặp lại ngắt quãng (Spaced Repetition)"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac

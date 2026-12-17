# AI Pitch Deck

> **EN:** Create investor-ready fundraising pitch decks | **VI:** Tạo bài thuyết trình gọi vốn
> **Target Users / Đối tượng:** Fundraising Startups / Startup gọi vốn | **Group:** Có thể thu phí | **Categories:** `New Skills, Business, Documents`

Create investor-ready fundraising pitch decks. Tạo bài thuyết trình gọi vốn.

---

## When to Use / Khi nào sử dụng

- Startup đang chuẩn bị gọi vốn vòng Pre-seed, Seed hoặc Series A cần cấu trúc lại toàn bộ bộ slide thuyết trình (10-12 slide).
- Founder đã có ý tưởng hoặc số liệu rời rạc nhưng chưa biết cách kể câu chuyện (Storytelling) mạch lạc, chứng minh **Why Now** và **Unit Economics**.
- Cần rà soát, nâng cấp Pitch Deck hiện có trước buổi Demo Day hoặc cuộc họp 1-on-1 với nhà đầu tư.
- Cần bộ câu hỏi "xoáy" thường gặp của nhà đầu tư (Investor Q&A Defense) kèm hướng trả lời bảo vệ định giá và mô hình kinh doanh.
- Cần soạn phiên bản **Reading Deck** (gửi email cho quỹ đọc trước) song song với **Presenting Deck** (trình chiếu 3-5 phút).

## Workflow / Quy trình thực hiện

1. Định hình Narrative Arc & Đầu đề kết luận (Action Titles)
2. Soạn thảo 12 Slide chuẩn Sequoia / YC
3. Kiểm chứng Unit Economics & Tính nhất quán số liệu
4. Chuẩn bị Investor Q&A Defense (Phản biện nhà đầu tư)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-pitch-deck/SKILL.md](./skills/ai-pitch-deck/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-pitch-deck/references/templates.md](./skills/ai-pitch-deck/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-pitch-deck.git
```

### Antigravity (Plugin)
Copy `ai-pitch-deck/` into your plugins directory / Chép thư mục `ai-pitch-deck/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-pitch-deck\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-pitch-deck/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-pitch-deck/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-pitch-deck/SKILL.md` and bilingual templates in `skills/ai-pitch-deck/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Startup đang chuẩn bị gọi vốn vòng Pre-seed, Seed hoặc Series A cần cấu trúc lại toàn bộ bộ slide thuyết trình (10-12 slide)"*
- *"Founder đã có ý tưởng hoặc số liệu rời rạc nhưng chưa biết cách kể câu chuyện (Storytelling) mạch lạc, chứng minh Why Now và Unit Economics"*
- *"Cần rà soát, nâng cấp Pitch Deck hiện có trước buổi Demo Day hoặc cuộc họp 1-on-1 với nhà đầu tư"*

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

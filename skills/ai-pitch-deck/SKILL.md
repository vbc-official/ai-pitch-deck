---
name: ai-pitch-deck
description: Tạo bài thuyết trình gọi vốn (Pitch Deck) 10-12 slide theo chuẩn Sequoia / Y Combinator, tích hợp chứng minh Unit Economics, cấu trúc Ask & Use of Funds, và bộ câu hỏi phản biện từ nhà đầu tư (Investor Q&A Defense).
metadata:
  code: AI-55
  title: "AI Pitch Deck"
  group: "Có thể thu phí"
  priority: null
  score: null
  target_users: "Startup gọi vốn"
  menu_categories:
    - "New Skills"
    - "Business"
    - "Documents"
  version: "1.0.0"
---

# AI Pitch Deck

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill hỗ trợ founder và startup xây dựng nội dung Pitch Deck gọi vốn sắc bén theo khung chuẩn Sequoia Capital / Y Combinator, tối ưu tính thuyết phục trước quỹ đầu tư (VC/Angel) và chuẩn bị sẵn kịch bản phản biện Q&A.

## Khi nào kích hoạt (When to Use)

- Startup đang chuẩn bị gọi vốn vòng Pre-seed, Seed hoặc Series A cần cấu trúc lại toàn bộ bộ slide thuyết trình (10-12 slide).
- Founder đã có ý tưởng hoặc số liệu rời rạc nhưng chưa biết cách kể câu chuyện (Storytelling) mạch lạc, chứng minh **Why Now** và **Unit Economics**.
- Cần rà soát, nâng cấp Pitch Deck hiện có trước buổi Demo Day hoặc cuộc họp 1-on-1 với nhà đầu tư.
- Cần bộ câu hỏi "xoáy" thường gặp của nhà đầu tư (Investor Q&A Defense) kèm hướng trả lời bảo vệ định giá và mô hình kinh doanh.
- Cần soạn phiên bản **Reading Deck** (gửi email cho quỹ đọc trước) song song với **Presenting Deck** (trình chiếu 3-5 phút).
- Không dùng cho bài thuyết trình bán hàng (Sales Deck) gửi khách hàng B2B hoặc báo cáo nội bộ vận hành.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Hỏi ngắn gọn tối đa 4 thông tin cốt lõi nếu người dùng chưa cung cấp; dùng giả định hợp lý (gắn nhãn `[Cần xác nhận]`) cho các chỉ số còn thiếu:

| Tham số đầu vào | Giá trị mặc định (Smart Default) | Ghi chú khai thác |
|---|---|---|
| Vòng gọi vốn & Mục tiêu vốn | Seed / \$300K-\$500K (Runway 18 tháng) | Điều chỉnh theo Pre-seed hoặc Series A |
| Sản phẩm & Mô hình kinh doanh | B2B SaaS hoặc Marketplace / D2C | Xác định cách thu tiền (Subscription, Take-rate, Margin) |
| Traction hiện tại | MRR/GMV, số khách hàng, tốc độ tăng trưởng MoM | Nếu Pre-revenue: dùng LOI, waitlist, pilot |
| Chỉ số Unit Economics | CAC, LTV, Payback Period, Gross Margin | Nếu chưa có: đưa công thức mục tiêu cần chứng minh |
| Đối tượng nhận Deck | Quỹ VC giai đoạn sớm / Angel Investor tại ĐNÁ | Quyết định mức độ chi tiết của phần Thị trường & Exit |
| Thời lượng trình bày | 3-5 phút (Demo Day) hoặc 15 phút (1-on-1 Pitch) | Điều chỉnh độ dài Speaker Notes tương ứng |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Định hình Narrative Arc & Đầu đề kết luận (Action Titles)
- Xác định luận điểm đầu tư cốt lõi (**Investment Thesis**) trong 1 câu: *Tại sao startup này có thể đạt quy mô trăm triệu USD và tại sao đội ngũ này thắng được?*
- Quy tắc vàng: Mỗi slide phải có **Action Title** (tiêu đề nêu thẳng kết luận/con số, không viết tiêu đề chung chung như "Vấn đề" hay "Thị trường").

### Bước 2: Soạn thảo 12 Slide chuẩn Sequoia / YC
Xây dựng nội dung chi tiết từng slide theo đúng trình tự tâm lý nhà đầu tư (mỗi slide tối đa 3-5 bullet súc tích + gợi ý visual/biểu đồ):
1. **Cover & One-liner**: Tên startup, 1 câu giải thích rõ *làm gì cho ai*, thông tin vòng gọi vốn.
2. **Problem**: Nỗi đau cấp bách, tốn kém tiền/thời gian của khách hàng (kèm số liệu hoặc tình huống thực tế).
3. **Solution**: Sản phẩm giải quyết vấn đề ra sao, giá trị mang lại gấp 10x cách cũ.
4. **Why Now**: 2-3 yếu tố vĩ mô/công nghệ/pháp lý khiến thời điểm này là "cửa sổ vàng".
5. **Market Size (TAM / SAM / SOM)**: Tính theo phương pháp **Bottom-up** (Số khách hàng mục tiêu x Giá trị đơn hàng năm), tránh chỉ trích dẫn báo cáo Top-down mơ hồ.
6. **Product**: Luồng hoạt động 3 bước hoặc điểm "Aha! Moment" (gợi ý ảnh chụp/mockup cần chèn).
7. **Traction**: Đường tăng trưởng (hockey stick), doanh thu, retention, case study khách hàng tiêu biểu.
8. **Business Model & Unit Economics**: Giá bán, biên lợi nhuận gộp, `LTV : CAC >= 3x`, thời gian hoàn vốn (Payback Period).
9. **Go-To-Market (GTM)**: 1-2 kênh tăng trưởng chủ lực đã kiểm chứng và kế hoạch mở rộng 12 tháng tới.
10. **Competition & Moat**: Ma trận 2x2 đặt startup ở góc trên bên phải + Lợi thế cạnh tranh bền vững (Network effect, dữ liệu độc quyền, switching cost).
11. **Team**: Founder-Market Fit (tại sao đội ngũ này làm được, thành tích nổi bật liên quan trực tiếp).
12. **Financials & The Ask**: Dự phóng 3 năm (tổng quan), số tiền gọi, **Use of Funds** (chia % cho Product/Tech, GTM/Sales, Ops) và cột mốc đạt được (Milestones) để gọi vòng tiếp theo.

### Bước 3: Kiểm chứng Unit Economics & Tính nhất quán số liệu
- Rà soát chéo: SOM ở Slide 5 phải khớp với doanh thu dự phóng năm 3 ở Slide 12; GTM ở Slide 9 phải giải thích được CAC ở Slide 8.
- Gắn cờ mọi con số giả định bằng `[Cần founder điền số thực tế]` để tuyệt đối không bịa số liệu tài chính.

### Bước 4: Chuẩn bị Investor Q&A Defense (Phản biện nhà đầu tư)
- Soạn 6-8 câu hỏi hóc búa nhất theo đúng ngành và giai đoạn gọi vốn (ví dụ: *Nếu ông lớn X sao chép tính năng này thì sao? Tại sao CAC tăng khi scale? Runway 18 tháng hết tiền mà chưa đạt KPI Series A thì sao?*).
- Cung cấp cấu trúc trả lời ngắn gọn: **Thừa nhận thực tế + Dữ liệu chứng minh + Kế hoạch giảm thiểu rủi ro**.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Tóm tắt Investment Thesis & One-liner**:
   - Câu định nghĩa startup sắc bén để mở đầu bài nói và dùng làm tiêu đề/đoạn mở đầu Cold Email gửi quỹ.
   - Đánh giá nhanh 3 điểm mạnh nhất và 2 rủi ro lớn nhất của hồ sơ gọi vốn hiện tại.
2. **Dàn bài chi tiết 12 Slide (Slide-by-Slide Script)**:
   - Mỗi slide gồm: **Action Title**, **Bullet nội dung** (<= 40 từ/slide), **Speaker Notes** (lời thuyết trình 20-30 giây), và **Gợi ý Visual/Biểu đồ**.
   - Phân biệt rõ slide bản **Reading Deck** (gửi qua email) và bản **Presenting Deck** (trình chiếu 3-5 phút).
3. **Bảng Unit Economics & Use of Funds**:
   - Tóm tắt các chỉ số `CAC`, `LTV`, `Payback Period`, `Gross Margin`, `Monthly Net Burn`, `Runway` và phân bổ vốn theo cột mốc 18 tháng.
   - Kiểm tra chéo tính nhất quán giữa SOM (Slide 5), GTM (Slide 9) và dự phóng doanh thu năm 3 (Slide 12).
4. **Bộ Q&A Defense & Appendix (6-8 câu hỏi xoáy)**:
   - Câu hỏi của VC + Gợi ý câu trả lời bản lĩnh (Thừa nhận thực tế + Dữ liệu + Giảm thiểu rủi ro).
   - Danh sách 3-4 slide **Appendix (Phụ lục)** nên chuẩn bị sẵn: Kiến trúc công nghệ, Cohort Retention, Pipeline B2B.
   - Gợi ý kịch bản gửi **Data Room** (tài liệu tài chính chi tiết, pháp lý, hợp đồng mẫu) sau cuộc họp đầu tiên.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Đối chiếu toàn bộ Pitch Deck với các tiêu chí sau và tham khảo mẫu tại [references/templates.md](./references/templates.md):

- [ ] Đủ 10-12 slide theo mạch Sequoia/YC; mọi tiêu đề slide đều là **Action Title** mang thông điệp kết luận.
- [ ] **Market Size (TAM/SAM/SOM)** được tính bằng công thức **Bottom-up** rõ ràng, có nguồn hoặc giả định minh bạch.
- [ ] **Unit Economics** thể hiện rõ `CAC`, `LTV`, `Gross Margin` và có sự liên kết logic với chiến lược **GTM**.
- [ ] **The Ask** nêu rõ số vốn gọi, thời gian Runway (12-18 tháng), tỷ lệ % Use of Funds và 2-3 Milestones cụ thể.
- [ ] Không có số liệu bịa đặt; các ô thiếu dữ liệu thực tế được đánh dấu rõ `[Cần xác nhận]`.
- [ ] Có bộ **Investor Q&A Defense** thực tế sát với mô hình kinh doanh của startup.
- [ ] Thời lượng thuyết trình tổng thể khớp khung 3-5 phút (khoảng 450-650 từ cho toàn bộ Speaker Notes).
- [ ] Có danh sách **Data Room** tối thiểu (Financial Model 3 năm, Cap Table, Hợp đồng/LOI tiêu biểu) sẵn sàng gửi sau buổi pitch.
- [ ] Đã kiểm tra chéo công thức **Runway** (`Vốn gọi / Monthly Net Burn >= 18 tháng`) khớp với các Milestones cam kết.

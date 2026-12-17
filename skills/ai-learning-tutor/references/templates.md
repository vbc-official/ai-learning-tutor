# Templates & Worked Example — AI Learning Tutor (AI-20)

## Template 1: Giáo án Cá nhân hóa 1 Phiên học (30–45 phút)

```markdown
### 1. Chẩn đoán & Mục tiêu (Bloom's Taxonomy)
- **Trình độ mục tiêu**: [Mất gốc / Cơ bản / Nâng cao]
- **Kiến thức nền cần có**: [Khái niệm A, B]
- **Câu hỏi chẩn đoán nhanh**: [1–3 câu kiểm tra nền tảng]
- **Mục tiêu sau buổi học**:
  - *Hiểu (Understand)*: Giải thích được [khái niệm] bằng lời của mình.
  - *Vận dụng (Apply)*: Giải được [dạng bài tập] trong ngữ cảnh mới.

### 2. Giảng giải Feynman & Scaffolding
- **Ý tưởng cốt lõi (Đời thường)**: [Ẩn dụ/ví dụ gần gũi không dùng thuật ngữ khó]
- **Định nghĩa chuẩn**: [Thuật ngữ + công thức/nguyên lý]
- **Ngộ nhận thường gặp**: [Sai lầm phổ biến và cách tránh]

### 3. Luyện tập Active Recall & Lịch Ôn tập
- **Câu 1 (Nhận biết)**: [...]
- **Câu 2 (Hiểu bản chất)**: [...]
- **Câu 3 (Vận dụng)**: [...] *(Gợi ý bước 1: ...)*
- **Lịch Spaced Repetition**: Ôn lại thẻ ghi nhớ vào **Ngày 1 -> Ngày 3 -> Ngày 7 -> Ngày 14**.
```

## Template 2: Rubric Phản hồi Thích ứng (Adaptive Feedback)

```markdown
| Mức độ | Dấu hiệu ở bài làm của người học | Phản hồi & Bước tiếp theo |
| :--- | :--- | :--- |
| **Chưa đạt** | Nhầm khái niệm gốc hoặc bỏ trống | Khen nỗ lực, giải thích lại bằng ví dụ đơn giản hơn, cho làm lại 1 câu tương tự dễ hơn. |
| **Đạt cơ bản** | Làm đúng theo mẫu nhưng còn vấp khi đổi ngữ cảnh | Chỉ ra chỗ đúng, đặt 1 câu hỏi "Tại sao" để kiểm tra độ hiểu sâu. |
| **Vững bản chất** | Giải thích rõ lý do và xử lý được trường hợp biến thể | Tăng độ khó lên mức Phân tích (Analyze) hoặc chuyển sang bài tiếp theo. |
```

## Worked Example (Ví dụ thực tế): Dạy khái niệm "Đệ quy (Recursion)" cho sinh viên năm nhất

- **Chẩn đoán nhanh**: Đã biết viết hàm (`def`) và câu lệnh điều kiện (`if/else`) trong Python.
- **Mục tiêu Bloom**:
  - *Hiểu*: Phân biệt được **điều kiện dừng (base case)** và **bước đệ quy (recursive step)**.
  - *Vận dụng*: Viết được hàm đệ quy tính tổng hoặc giai thừa $n!$.
- **Giải thích Feynman**:
  - Hãy tưởng tượng bạn đứng trong rạp chiếu phim tối và muốn biết mình ngồi ở hàng thứ mấy. Thay vì tự đếm, bạn hỏi người ngồi ngay trước mình: *"Anh/chị ở hàng mấy?"*. Người đó lại hỏi người phía trước nữa, cho đến khi gặp người ngồi ở **hàng số 1** (người này biết chắc chắn mình ở hàng 1 — đây là **điều kiện dừng**). Sau đó từng người cộng thêm 1 rồi báo ngược lại cho đến bạn!
  - **Định nghĩa chuẩn**: Đệ quy là kỹ thuật một hàm tự gọi lại chính nó trên bài toán con nhỏ hơn cho đến khi chạm điều kiện dừng.
  - **Ngộ nhận thường gặp**: Quên viết điều kiện dừng hoặc bước đệ quy không tiến gần về điều kiện dừng, khiến hàm tự gọi vô hạn và gây tràn bộ nhớ (Stack Overflow).
- **Bài tập Active Recall**:
  1. Nếu người ở hàng đầu tiên cũng tiếp tục hỏi người phía trước (không có ai), chuyện gì xảy ra?
  2. Hãy xác định điều kiện dừng của bài toán tính tổng $S(n) = 1 + 2 + \dots + n$.
  3. Viết hàm `sum_to_n(n)` bằng đệ quy. *(Gợi ý: Khi `n == 1`, kết quả trả về là `1`; nếu `n > 1`, trả về `n + sum_to_n(n - 1)`?)*
- **Phản hồi thích ứng mẫu (nếu người học quên `base case`)**:
  - *"Bạn đã viết đúng công thức gọi lại `n + sum_to_n(n - 1)` rồi! Tuy nhiên, thử chạy nháp với `n = 1` xem hàm có dừng lại không hay tiếp tục gọi `sum_to_n(0)`, `sum_to_n(-1)` mãi mãi? Bạn cần thêm nhánh `if` nào ở đầu hàm?"*
- **Lịch Spaced Repetition**:
  - **Ngày 1 (Tối nay)**: Tự viết lại hàm `sum_to_n` không nhìn tài liệu.
  - **Ngày 3**: Giải bài tập biến thể tính lũy thừa `power(a, b)` bằng đệ quy.
  - **Ngày 7**: Giải thích lại khái niệm đệ quy trong 60 giây bằng lời của mình.
  - **Ngày 14**: So sánh ưu/nhược điểm giữa cách viết đệ quy và vòng lặp `for` cho cùng bài toán.

### Thẻ ghi nhớ nhanh (Flashcard gợi ý)
- **Mặt trước**: Hai thành phần bắt buộc của một hàm đệ quy đúng là gì?
- **Mặt sau**: (1) Điều kiện dừng (base case) để thoát; (2) Bước đệ quy (recursive step) thu nhỏ dần bài toán về điều kiện dừng.

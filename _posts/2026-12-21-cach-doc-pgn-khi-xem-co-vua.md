---
layout: guide
title: "Cách đọc biên bản PGN khi xem video cờ vua: theo kịp từng nước"
description: "Cách đọc PGN và ký hiệu nước đi khi xem video cờ vua: nhận ô đích, đọc nước bắt, nhập thành và theo biến mà không lẫn ván thật."
topic: "Đọc biên bản"
date: 2026-12-21 02:28:00 +0700
updated_label: "21/12/2026"
video_feature: true
feature_order: 5
sections:
  - id: nhin-o-dich-truoc-roi-tim-dung-quan
    label: "Nhìn ô đích trước, rồi tìm đúng quân"
  - id: doc-thu-mot-doan-du-ngan-de-bay-lai
    label: "Đọc thử một đoạn đủ ngắn để bày lại"
  - id: khi-mot-o-dich-co-hai-quan-cung-toi-duoc
    label: "Khi một ô đích có hai quân cùng tới được"
  - id: nhung-dau-de-bi-bo-sot
    label: "Những dấu dễ bị bỏ sót"
  - id: thu-theo-mot-nhanh-ma-khong-lam-lech-ban-co
    label: "Thử theo một nhánh mà không làm lệch bàn cờ"
  - id: mot-cach-luyen-khi-xem-van-dai
    label: "Một cách luyện khi xem ván dài"
---

Muốn đọc `Nf3` khi đang xem bình luận cờ vua, đừng tìm ngay ô xuất phát. Hãy đọc ngược từ đích: **f3 là ô đến, N là Mã**. Sau đó nhìn thế cờ để tìm quân Mã của bên đang đi có thể tới f3 hợp lệ. Cách đọc này giúp bạn theo kịp phần lớn nước đi mà không phải học thuộc cả bảng ký hiệu ngay từ đầu.

PGN là định dạng văn bản lưu ván cờ, gồm thông tin như tên kỳ thủ, sự kiện, kết quả và chuỗi nước đi. SAN là cách ghi từng nước trong phần nước đi của PGN. Nói gọn: **PGN là cả bản ghi, còn `Nf3` là một nước được viết ở dạng SAN.** [Xem đặc tả PGN](https://www.saremba.de/chessgml/standards/pgn/pgn-complete.htm).

<h2 id="nhin-o-dich-truoc-roi-tim-dung-quan">Nhìn ô đích trước, rồi tìm đúng quân</h2>

Bàn cờ dùng cột `a` đến `h` và hàng `1` đến `8`. Theo góc nhìn bên Trắng, `a1` là góc trái gần người chơi. Khi video xoay bàn để nhìn từ phía Đen, tên các ô không đổi. Hãy tìm nhãn cột và hàng trên màn hình thay vì đoán trái phải theo hướng camera.

Biên bản tiếng Anh viết `K` cho Vua, `Q` cho Hậu, `R` cho Xe, `B` cho Tượng và `N` cho Mã. Tốt không có chữ cái đứng trước trong những nước thông thường. Vì vậy `e4` là Tốt đi đến e4, `Bb5` là Tượng đi đến b5, còn `Qd2` là Hậu đi đến d2. Nhớ `N` là Mã để không nhầm với `K` của Vua. [Đối chiếu ký hiệu tại Phụ lục C của FIDE](https://rcc.fide.com/appendixc/).

<h2 id="doc-thu-mot-doan-du-ngan-de-bay-lai">Đọc thử một đoạn đủ ngắn để bày lại</h2>

Từ thế xuất phát, thử đọc và đi lần lượt:

```text
1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6 5. O-O
```

`1. e4 e5` là lượt số 1: Trắng đưa Tốt từ e2 lên e4, Đen đáp bằng Tốt từ e7 xuống e5. Ở lượt số 2, Mã Trắng từ g1 đến f3, rồi Mã Đen từ b8 đến c6. Khi xem một đoạn cắt giữa ván, bạn có thể thấy `2... Nc6` đứng riêng. Ba dấu chấm sau số lượt báo đoạn ghi bắt đầu bằng nước của **Đen**, chứ không phải video bỏ qua một nước.

Dừng ở `4. Bxc6 dxc6`. Chữ `x` nghĩa là bắt quân. Tượng Trắng ở b5 bắt Mã tại c6. Đến lượt Đen, chữ `d` trong `dxc6` là **cột xuất phát của Tốt**, còn `c6` vẫn là ô đích. Tốt Đen từ d7 bắt lại Tượng. Hãy nhìn bàn để kiểm: ô c6 giờ có Tốt Đen, không còn Tượng Trắng lẫn Mã Đen.

Cuối đoạn, `5. O-O` là Trắng nhập thành cánh Vua: Vua sang g1, Xe từ h1 sang f1. Trong PGN xuất theo chuẩn, `O-O` và `O-O-O` dùng chữ **O** hoa. Biên bản theo quy ước FIDE có thể ghi bằng số **0**. Đây là hai cách ghi cùng loại nước, không phải hai luật khác nhau.

<h2 id="khi-mot-o-dich-co-hai-quan-cung-toi-duoc">Khi một ô đích có hai quân cùng tới được</h2>

Hãy bày đoạn mở khác: `1. d4 Nf6 2. Nf3 d5`. Hai Mã Trắng ở b1 và f3 đều có thể đi tới d2. Nếu biên bản ghi `3. Nbd2`, chữ b chọn Mã từ cột b; nếu ghi `3. Nfd2`, chữ f chọn Mã từ cột f. Đó là hai lựa chọn ở **cùng một lượt**, không phải hai nước đi liên tiếp.

Nếu hai quân có chung cột xuất phát, ký hiệu có thể dùng số hàng để phân biệt. Hãy loại các quân không thể đi hợp lệ trước: một quân bị ghim khiến Vua mình lộ chiếu không được tính chỉ vì hình dạng nước đi của nó trông đúng.

<h2 id="nhung-dau-de-bi-bo-sot">Những dấu dễ bị bỏ sót</h2>

- **`+`** là chiếu; **`#`** là chiếu bí. Cả hai mô tả thế cờ **sau** nước vừa ghi.
- **`e8=Q`** là Tốt tới e8 và phong Hậu. Chữ sau dấu bằng là quân mới.
- **`1-0`, `0-1`, `1/2-1/2`** là kết quả, không phải nước đi. **`*`** cho biết bản ghi chưa có kết quả xác định.
- Phần trong **`{…}`** là bình luận; phần trong **`(…)`** là biến phân tích. Nếu muốn chép lại ván thật, theo dòng chính trước.

<h2 id="thu-theo-mot-nhanh-ma-khong-lam-lech-ban-co">Thử theo một nhánh mà không làm lệch bàn cờ</h2>

Giả sử dòng ghi là `1. e4 e5 2. Nf3 Nc6 (2... Nf6) 3. Bb5`. Trên dòng chính, Đen đi `2... Nc6`. Phương án trong ngoặc cho thấy Đen cũng có thể chọn `2... Nf6`. Muốn thử nhánh đó trên bàn thật, đưa Mã Đen từ c6 về b8 trước. Sau đó mới đưa Mã còn lại từ g8 đến f6. Đọc tiếp dòng chính thì hoàn tác nhánh thử và trả Mã về c6 theo biên bản. Không làm cả hai nước Mã liên tiếp: đó là hai cách trả lời **cùng một lượt**.

<h2 id="mot-cach-luyen-khi-xem-van-dai">Một cách luyện khi xem ván dài</h2>

Chọn khoảng năm lượt. Dừng ngay trước nước hay được nhắc tới, ghi tên quân và ô đích, rồi đối chiếu với bàn trong video. Nếu muốn thử phương án khác, ghi riêng dưới mục “nước mình đề xuất” để không lẫn với nước đã xảy ra. Khi muốn hỏi người khác về một nước trong video, ghi số lượt **và** phút:giây nếu biết. Ví dụ: “ở phút 08:40, sau nước `18...` của Đen”. Hai con số làm hai việc khác nhau.

**Thử ngay:** mở [một ván dài trong thư viện Cờ Vua 3D]({{ '/video/' | relative_url }}#video-dai), dừng ở nước đầu tiên có `x`, rồi tự chỉ ra quân bắt, ô xuất phát và ô đích trước khi nghe lời bình.

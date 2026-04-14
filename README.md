# Đồ Họa Máy Tính - Tiểu Luận Fractal (WebGL)

Dự án này là bài tiểu luận môn Đồ họa máy tính, tập trung vào việc mô phỏng và tương tác với các cấu trúc Fractal bằng WebGL. 

Dự án cung cấp một giao diện trực quan cho phép người dùng thay đổi các thông số toán học, mức độ đệ quy và màu sắc trong thời gian thực. Toàn bộ quá trình render được thực hiện trên GPU thông qua GLSL Shader để đảm bảo hiệu năng cao.

## Danh sách các Fractal được hỗ trợ

Dự án triển khai 5 loại Fractal chia làm 2 nhóm chính:

1. **Nhóm hình học (Tạo tọa độ bằng JavaScript, vẽ bằng WebGL Buffer):**
   * **Bông tuyết Koch (Koch Snowflake):** Hỗ trợ dạng Đường cong (Curve) và Bông tuyết (Snowflake).
   * **Đảo Minkowski (Minkowski Island):** Hỗ trợ dạng Xúc xích (Sausage) và Đảo (Island).
   * **Sierpinski:** Hỗ trợ dạng Tam giác (Triangle) và Thảm hình vuông (Carpet).

2. **Nhóm số phức (Tính toán trực tiếp trong Fragment Shader):**
   * **Tập Mandelbrot (Mandelbrot Set):** Render hệ thống tọa độ phức với tính năng phóng to sâu.
   * **Tập Julia (Julia Set):** Hỗ trợ thay đổi trực tiếp phần thực và phần ảo của hằng số $C$.

## Tính năng nổi bật

* **Tương tác chuột:** Kéo thả để di chuyển không gian nhìn (Pan), cuộn chuột để phóng to/thu nhỏ (Zoom) linh hoạt trên tất cả các loại hình.
* **Đồng bộ UI:** Các thanh trượt (slider) và ô nhập số (input number) được đồng bộ hóa tức thì, mang lại trải nghiệm mượt mà như một đoạn hoạt họa.
* **Tùy chỉnh thị giác:** Hỗ trợ thay đổi màu sắc chủ đạo thông qua Color Picker.
* **Kiểm soát hiệu năng:** Tích hợp giới hạn độ sâu đệ quy tự động để tránh tràn bộ nhớ trình duyệt.

## Cấu trúc thư mục

\`\`\`text
/
├── index.html                  # Giao diện chính của ứng dụng
├── README.md                   # Tài liệu mô tả dự án
└── SOURCE/
    ├── style.css               # Chứa các định dạng giao diện
    ├── webgl_init.js           # Khởi tạo WebGL context và biên dịch Shader
    ├── Koch Snowflake.js       # Thuật toán đệ quy Koch
    ├── Minkowski.js            # Thuật toán đệ quy Minkowski
    ├── Sierpinski.js           # Thuật toán đệ quy Sierpinski
    ├── Mandelbrot.js           # Fragment Shader cho tập Mandelbrot
    └── Julia.js                # Fragment Shader cho tập Julia
\`\`\`

## Hướng dẫn sử dụng

Dự án chạy hoàn toàn trên nền tảng web client-side, không yêu cầu cài đặt máy chủ phức tạp.

1. Tải toàn bộ mã nguồn về máy.
2. Mở tệp tin `index.html` bằng bất kỳ trình duyệt web hiện đại nào có hỗ trợ WebGL (Chrome, Firefox, Edge, Safari).
3. Sử dụng bảng điều khiển bên dưới vùng vẽ để thay đổi loại Fractal, tinh chỉnh mức độ lặp, vị trí, độ phóng đại hoặc màu sắc theo ý muốn.
# PDFCrowd Scraper

Script Python để chuyển đổi URL thành PDF sử dụng PDFCrowd service thông qua reverse engineering.

## 🚀 Tính năng

- ✅ Chuyển đổi URL thành PDF
- ✅ Hỗ trợ đọc cấu hình từ file HAR
- ✅ Anti-detection với IAS token calculation
- ✅ Tự động lưu PDF vào folder `output/`
- ✅ Thời gian chờ tối ưu (0.1-0.3s)
- ✅ Error handling đầy đủ

## 📋 Yêu cầu

- Python 3.6+
- Thư viện: `requests`

## 🛠️ Cài đặt

```bash
# Cài đặt dependencies
pip install requests

# Hoặc sử dụng requirements.txt
pip install -r requirements.txt
```

## 📖 Cách sử dụng

### Chuyển đổi URL thành PDF

```bash
python3 pdfcrowd_reverse_engineered.py --url "https://example.com" --output "example.pdf"
```

## 📁 Cấu trúc thư mục

```
scribd-v2/
├── pdfcrowd_reverse_engineered.py    # Script chính
├── requirements.txt                   # Dependencies
├── test.html                         # File test HTML
├── output/                           # Folder chứa PDF output
│   ├── example.pdf
│   ├── result.pdf
│   └── ...
└── README.md                         # Hướng dẫn này
```

## 🔧 Tham số

| Tham số | Mô tả | Ví dụ |
|---------|-------|-------|
| `--url` | URL cần chuyển đổi (bắt buộc) | `--url "https://google.com"` |
| `--output` | Tên file output | `--output "result.pdf"` |

## 📊 Ví dụ sử dụng

### Chuyển đổi trang web thông thường

```bash
python3 pdfcrowd_reverse_engineered.py --url "https://httpbin.org/html" --output "httpbin.pdf"
```

### Chuyển đổi Google

```bash
python3 pdfcrowd_reverse_engineered.py --url "https://www.google.com" --output "google.pdf"
```

### Chuyển đổi GitHub

```bash
python3 pdfcrowd_reverse_engineered.py --url "https://www.github.com" --output "github.pdf"
```

## 🔍 Cách hoạt động

1. **Lấy CSRF token**: Script tự động lấy CSRF token từ trang PDFCrowd
2. **Tính toán IAS token**: Sử dụng logic reverse engineered từ JavaScript
3. **Gửi request**: POST request với đầy đủ headers và form data
4. **Tải PDF**: Tự động tải file PDF về folder `output/`

## ⚡ Tối ưu hóa

- Thời gian chờ ngắn (0.1-0.3s) để chạy nhanh
- Headers giống browser thật để tránh detection
- IAS token calculation chính xác theo JavaScript logic
- Tự động tạo folder output

## 🐛 Xử lý lỗi

Script có xử lý đầy đủ các lỗi:
- Lỗi mạng (timeout, connection)
- Lỗi HTTP (4xx, 5xx)
- Lỗi JSON parsing
- Lỗi file I/O

## 📝 Lưu ý

- Tất cả file PDF sẽ được lưu vào folder `output/`
- Script sử dụng demo mode (có watermark PDFCrowd)
- Để loại bỏ watermark, cần API key chính thức
- Không nên chạy quá nhanh để tránh rate limiting

## 🔒 Bảo mật

- Script không lưu trữ thông tin cá nhân
- Chỉ gửi URL cần chuyển đổi đến PDFCrowd
- Không có API key hoặc thông tin nhạy cảm

## 📞 Hỗ trợ

Nếu gặp vấn đề, hãy kiểm tra:
1. Kết nối internet
2. URL có hợp lệ không
3. File HAR có đúng format không
4. Quyền ghi file trong thư mục

---

**Lưu ý**: Script này chỉ dành cho mục đích học tập và nghiên cứu. Vui lòng tuân thủ Terms of Service của PDFCrowd.
# Scribd Downloader - Next.js Version

Ứng dụng tải file PDF qua proxy server được xây dựng bằng Next.js với cả backend và frontend.

## Tính năng

- **Frontend**: React component với giao diện đẹp
- **Backend**: API Routes của Next.js thay thế Flask
- **Proxy Download**: Tải file PDF qua server để tránh CORS
- **TypeScript**: Hỗ trợ TypeScript đầy đủ

## Cài đặt

```bash
cd src_v2
npm install
```

## Chạy ứng dụng

### Development
```bash
npm run dev
```

Ứng dụng sẽ chạy tại: http://localhost:3000

### Production
```bash
npm run build
npm start
```

## API Endpoints

- `GET /api/download?url=<file_url>` - Tải file PDF qua proxy

## So sánh với version cũ

| Feature | Flask Version | Next.js Version |
|---------|---------------|-----------------|
| Backend | Flask (Python) | Next.js API Routes |
| Frontend | HTML tĩnh | React components |
| Ports | 2 ports (5000, 8000) | 1 port (3000) |
| TypeScript | Không | Có |
| SSR/SSG | Không | Có |

## Cấu trúc thư mục

```
src_v2/
├── src/
│   └── app/
│       ├── api/
│       │   └── download/
│       │       └── route.ts      # API endpoint
│       ├── globals.css           # Global styles
│       ├── layout.tsx            # Root layout
│       └── page.tsx              # Home page
├── next.config.js                # Next.js config
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
└── README.md                     # This file
```

## Lưu ý

- File được tải về sẽ có tên "test.pdf"
- API hỗ trợ CORS cho tất cả origins
- Sử dụng streaming để tải file lớn hiệu quả
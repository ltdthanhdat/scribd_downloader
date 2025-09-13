import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Scribd Downloader - Tải PDF miễn phí',
    description: 'Tải file PDF từ Scribd và các trang web khác qua proxy server. Hỗ trợ bypass CORS, tải nhanh và miễn phí.',
    keywords: ['scribd downloader', 'tải pdf', 'pdf downloader', 'scribd', 'proxy download', 'cors bypass'],
    authors: [{ name: 'Scribd Downloader Team' }],
    creator: 'Scribd Downloader',
    publisher: 'Scribd Downloader',
    robots: 'index, follow',
    openGraph: {
        title: 'Scribd Downloader - Tải PDF miễn phí',
        description: 'Tải file PDF từ Scribd và các trang web khác qua proxy server. Hỗ trợ bypass CORS, tải nhanh và miễn phí.',
        type: 'website',
        locale: 'vi_VN',
        siteName: 'Scribd Downloader',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Scribd Downloader - Tải PDF miễn phí',
        description: 'Tải file PDF từ Scribd và các trang web khác qua proxy server.',
    },
    viewport: 'width=device-width, initial-scale=1',
    themeColor: '#000000',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="vi">
            <body>{children}</body>
        </html>
    );
}
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Scribd Downloader - Next.js',
    description: 'Tải file PDF qua proxy server',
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
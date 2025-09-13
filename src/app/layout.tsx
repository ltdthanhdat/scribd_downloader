import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Scribd Downloader - Download PDF for Free',
    description: 'Download PDF files from Scribd and other websites via proxy server. Supports CORS bypass, fast download and free.',
    keywords: ['scribd downloader', 'download pdf', 'pdf downloader', 'scribd', 'proxy download', 'cors bypass'],
    authors: [{ name: 'Scribd Downloader Team' }],
    creator: 'Scribd Downloader',
    publisher: 'Scribd Downloader',
    robots: 'index, follow',
    openGraph: {
        title: 'Scribd Downloader - Download PDF for Free',
        description: 'Download PDF files from Scribd and other websites via proxy server. Supports CORS bypass, fast download and free.',
        type: 'website',
        locale: 'en_US',
        siteName: 'Scribd Downloader',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Scribd Downloader - Download PDF for Free',
        description: 'Download PDF files from Scribd and other websites via proxy server.',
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
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
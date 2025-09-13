import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Scribd Downloader - Free PDF Download Tool',
    description: 'Download PDF documents from Scribd instantly and for free. Simple, fast, and secure PDF downloader with no registration required.',
    keywords: [
        'scribd downloader',
        'download pdf',
        'pdf downloader',
        'scribd',
        'free pdf download',
        'document downloader',
        'pdf converter',
        'online pdf download'
    ],
    authors: [{ name: 'Scribd Downloader' }],
    creator: 'Scribd Downloader',
    publisher: 'Scribd Downloader',
    robots: 'index, follow',
    openGraph: {
        title: 'Scribd Downloader - Free PDF Download Tool',
        description: 'Download PDF documents from Scribd instantly and for free. Simple, fast, and secure PDF downloader with no registration required.',
        type: 'website',
        locale: 'en_US',
        siteName: 'Scribd Downloader',
        url: 'https://scribd-downloader.com',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Scribd Downloader - Free PDF Download Tool',
        description: 'Download PDF documents from Scribd instantly and for free. Simple, fast, and secure.',
        creator: '@scribddownloader',
    },
    viewport: 'width=device-width, initial-scale=1',
    themeColor: '#667eea',
    alternates: {
        canonical: 'https://scribd-downloader.com',
    },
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
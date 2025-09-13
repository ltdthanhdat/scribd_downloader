import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
    metadataBase: new URL('https://scribd-free-downloader.vercel.app'),
    title: {
        default: 'Scribd Downloader - Free PDF Download Tool',
        template: '%s | Scribd Downloader',
    },
    description: 'Download PDF documents from Scribd instantly and for free. Simple, fast, and secure PDF downloader with no registration required.',
    keywords: [
        'scribd downloader',
        'download pdf',
        'pdf downloader',
        'scribd',
        'free pdf download',
        'document downloader',
        'pdf converter',
        'online pdf download',
        'scribd to pdf',
        'pdf extractor'
    ],
    authors: [{ name: 'Scribd Downloader Team' }],
    creator: 'Scribd Downloader',
    publisher: 'Scribd Downloader',
    robots: {
        index: true,
        follow: true,
        nocache: false,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        title: 'Scribd Downloader - Free PDF Download Tool',
        description: 'Download PDF documents from Scribd instantly and for free. Simple, fast, and secure PDF downloader with no registration required.',
        type: 'website',
        locale: 'en_US',
        siteName: 'Scribd Downloader',
        url: 'https://scribd-free-downloader.vercel.app',
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
                alt: 'Scribd Downloader - Free PDF Download Tool',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Scribd Downloader - Free PDF Download Tool',
        description: 'Download PDF documents from Scribd instantly and for free. Simple, fast, and secure.',
        creator: '@scribddownloader',
        images: ['/og-image.png'],
    },
    viewport: 'width=device-width, initial-scale=1',
    themeColor: '#667eea',
    alternates: {
        canonical: 'https://scribd-free-downloader.vercel.app',
    },
    verification: {
        google: 'your-google-verification-code',
        yandex: 'your-yandex-verification-code',
        yahoo: 'your-yahoo-verification-code',
    },
    category: 'technology',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                {children}
                <Analytics />
            </body>
        </html>
    );
}
import { DownloadForm, Header } from '@/components';

export default function Home() {
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Scribd Downloader',
        description: 'Download PDF documents from Scribd instantly and for free. Simple, fast, and secure PDF downloader with no registration required.',
        url: 'https://scribd-free-downloader.vercel.app',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Web Browser',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
        },
        creator: {
            '@type': 'Organization',
            name: 'Scribd Downloader Team',
        },
        featureList: [
            'Free PDF Download',
            'No Registration Required',
            'Fast Download Speed',
            'Secure Processing',
            'Easy to Use Interface',
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(structuredData),
                }}
            />
            <div className="container">
                <Header />
                <DownloadForm />
            </div>
        </>
    );
}
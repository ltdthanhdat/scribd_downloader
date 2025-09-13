import { NextRequest, NextResponse } from 'next/server';
import { processDocDownloader } from '@/lib/docdownloader';

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const sourceUrl = searchParams.get('url');

    if (!sourceUrl) {
        return NextResponse.json(
            { error: "Missing 'url' parameter" },
            { status: 400 }
        );
    }

    try {
        // Process Scribd URL using DocDownloader
        const docResult = await processDocDownloader(sourceUrl);

        if (!docResult.success || !docResult.downloadUrl) {
            return NextResponse.json(
                { error: docResult.error || 'Cannot process Scribd URL' },
                { status: 400 }
            );
        }

        // Download file from DocDownloader
        const response = await fetch(docResult.downloadUrl, {
            method: 'GET',
            headers: {
                'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64; rv:142.0) Gecko/20100101 Firefox/142.0',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Referer': 'https://docdownloader.com/',
            },
        });

        if (!response.ok) {
            return NextResponse.json(
                { error: `DocDownloader returned ${response.status}` },
                { status: response.status }
            );
        }

        const contentType = response.headers.get('content-type') || 'application/pdf';
        const contentDisposition = `attachment; filename="scribd-document.pdf"`;

        // Create ReadableStream from response
        const stream = new ReadableStream({
            start(controller) {
                const reader = response.body?.getReader();
                if (!reader) {
                    controller.close();
                    return;
                }

                function pump(): Promise<void> {
                    return reader!.read().then(({ done, value }) => {
                        if (done) {
                            controller.close();
                            return;
                        }
                        controller.enqueue(value);
                        return pump();
                    });
                }

                return pump();
            },
        });

        return new NextResponse(stream, {
            status: 200,
            headers: {
                'Content-Type': contentType,
                'Content-Disposition': contentDisposition,
                'Cache-Control': 'no-store',
            },
        });
    } catch (error) {
        console.error('Download error:', error);
        return NextResponse.json(
            { error: `Download request error: ${error}` },
            { status: 502 }
        );
    }
}
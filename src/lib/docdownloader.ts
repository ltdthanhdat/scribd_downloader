export interface DocDownloaderResponse {
    success: boolean;
    downloadUrl?: string;
    waitingUrl?: string;
    error?: string;
}

export const processDocDownloader = async (url: string): Promise<DocDownloaderResponse> => {
    try {
        // Gọi API init của DocDownloader
        const initUrl = `https://docdownloader.com/init/scribd?url=${encodeURIComponent(url)}`;

        const response = await fetch(initUrl, {
            method: 'GET',
            redirect: 'manual', // Không follow redirect, lấy location header
            headers: {
                'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64; rv:142.0) Gecko/20100101 Firefox/142.0',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.5',
                'Accept-Encoding': 'gzip, deflate, br, zstd',
                'Sec-GPC': '1',
                'Connection': 'keep-alive',
                'Referer': 'https://docdownloader.com/',
                'Upgrade-Insecure-Requests': '1',
                'Sec-Fetch-Dest': 'document',
                'Sec-Fetch-Mode': 'navigate',
                'Sec-Fetch-Site': 'same-origin',
                'Sec-Fetch-User': '?1',
                'Priority': 'u=0, i'
            }
        });

        if (response.status !== 307) {
            throw new Error(`DocDownloader API returned ${response.status}, expected 307 redirect`);
        }

        // Lấy location header từ redirect
        const location = response.headers.get('location');
        if (!location) {
            throw new Error('Không tìm thấy location header trong redirect');
        }

        // Thay "download" thành "get" để tạo download URL
        const downloadUrl = location.replace('/download/', '/get/');

        return {
            success: true,
            waitingUrl: location,
            downloadUrl
        };

    } catch (error) {
        console.error('DocDownloader error:', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Lỗi không xác định'
        };
    }
};
'use client';

import { useState } from 'react';

export default function Home() {
    const [url, setUrl] = useState('https://docdownloader.com/get/recipes-from-tequila-by-joanne-weir-pdf-free');
    const [status, setStatus] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const downloadAsTestPdf = async () => {
        if (!url.trim()) {
            setStatus('Vui lòng nhập URL hợp lệ.');
            return;
        }

        try {
            setIsLoading(true);
            setStatus('Đang bắt đầu tải qua proxy...');

            // Điều hướng sang API route để tải trực tiếp
            const backendUrl = `/api/download?url=${encodeURIComponent(url)}`;
            window.location.href = backendUrl;

            setStatus('Đang tải file...');
        } catch (err) {
            console.error(err);
            setStatus('Lỗi tải file: ' + (err && (err as Error).message ? (err as Error).message : err));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h1>Tải về dưới tên "test.pdf"</h1>
                <label htmlFor="fileUrl">Dán link cần tải</label>
                <div className="row">
                    <input
                        id="fileUrl"
                        type="url"
                        placeholder="https://.../file.pdf"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                    />
                    <button
                        id="btn"
                        onClick={downloadAsTestPdf}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Đang tải...' : 'Download'}
                    </button>
                </div>
                <div className="hint">
                    Mẹo: Nên dùng link trực tiếp tới file PDF. Nếu bị chặn CORS, hãy dùng proxy phía server.
                </div>
                {status && (
                    <div className={`status ${status.includes('Lỗi') ? 'error' : 'ok'}`}>
                        {status}
                    </div>
                )}
            </div>
        </div>
    );
}
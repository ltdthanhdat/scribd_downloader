'use client';

import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { useDownload } from '@/hooks/useDownload';
import { DEFAULT_URL, BUTTON_TEXT } from '@/lib/constants';

export function DownloadForm() {
    const { url, status, isLoading, setUrl, download } = useDownload(DEFAULT_URL);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !isLoading && url.trim()) {
            download();
        }
    };

    return (
        <Card>
            <label htmlFor="fileUrl">Paste link to download</label>
            <div className="row">
                <Input
                    id="fileUrl"
                    type="url"
                    placeholder="https://www.scribd.com/document/..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <Button
                    id="btn"
                    onClick={download}
                    disabled={isLoading}
                >
                    {isLoading ? BUTTON_TEXT.LOADING : BUTTON_TEXT.DOWNLOAD}
                </Button>
            </div>
            {status && (
                <div className={`status ${status.includes('error') ? 'error' : 'ok'}`}>
                    {status}
                </div>
            )}
        </Card>
    );
}
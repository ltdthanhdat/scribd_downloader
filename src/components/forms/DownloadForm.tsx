'use client';

import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { useDownload } from '@/hooks/useDownload';
import { DEFAULT_URL, BUTTON_TEXT } from '@/lib/constants';

export function DownloadForm() {
    const { url, status, isLoading, setUrl, download } = useDownload(DEFAULT_URL);

    return (
        <Card>
            <label htmlFor="fileUrl">Dán link cần tải</label>
            <div className="row">
                <Input
                    id="fileUrl"
                    type="url"
                    placeholder="https://.../file.pdf"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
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
                <div className={`status ${status.includes('Lỗi') ? 'error' : 'ok'}`}>
                    {status}
                </div>
            )}
        </Card>
    );
}
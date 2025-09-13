export interface DownloadState {
    url: string;
    status: string;
    isLoading: boolean;
}

export interface DownloadFormProps {
    initialUrl?: string;
    onDownload?: (url: string) => void;
}

export type DownloadStatus = 'idle' | 'loading' | 'success' | 'error';
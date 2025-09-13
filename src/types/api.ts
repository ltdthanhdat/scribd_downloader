export interface DownloadResponse {
    success: boolean;
    message?: string;
    error?: string;
}

export interface DownloadRequest {
    url: string;
}
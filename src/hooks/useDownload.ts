import { useState } from 'react';
import { downloadFile } from '../lib/download';
import { formatError } from '../lib/utils';
import { DOWNLOAD_MESSAGES } from '../lib/constants';
import type { DownloadState } from '../types/common';

export function useDownload(initialUrl: string = '') {
    const [state, setState] = useState<DownloadState>({
        url: initialUrl,
        status: '',
        isLoading: false,
    });

    const setUrl = (url: string) => {
        setState(prev => ({ ...prev, url }));
    };

    const download = async () => {
        try {
            setState(prev => ({
                ...prev,
                isLoading: true,
                status: DOWNLOAD_MESSAGES.STARTING
            }));

            await downloadFile(state.url);

            setState(prev => ({
                ...prev,
                status: DOWNLOAD_MESSAGES.DOWNLOADING
            }));
        } catch (error) {
            setState(prev => ({
                ...prev,
                status: DOWNLOAD_MESSAGES.ERROR_PREFIX + formatError(error)
            }));
        } finally {
            setState(prev => ({ ...prev, isLoading: false }));
        }
    };

    return {
        url: state.url,
        status: state.status,
        isLoading: state.isLoading,
        setUrl,
        download,
    };
}
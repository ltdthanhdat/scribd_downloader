export const downloadFile = async (url: string): Promise<void> => {
    if (!url.trim()) {
        throw new Error('Please enter a valid URL.');
    }

    // Navigate to API route for direct download
    const backendUrl = `/api/download?url=${encodeURIComponent(url)}`;
    window.location.href = backendUrl;
};
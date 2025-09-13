export const downloadFile = async (url: string): Promise<void> => {
    if (!url.trim()) {
        throw new Error('Vui lòng nhập URL hợp lệ.');
    }

    // Điều hướng sang API route để tải trực tiếp
    const backendUrl = `/api/download?url=${encodeURIComponent(url)}`;
    window.location.href = backendUrl;
};
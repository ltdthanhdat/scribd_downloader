export const formatError = (error: unknown): string => {
    if (error && typeof error === 'object' && 'message' in error) {
        return (error as Error).message;
    }
    return String(error);
};

export const isValidUrl = (url: string): boolean => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};
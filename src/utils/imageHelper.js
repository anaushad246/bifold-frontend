/**
 * Centralized image URL helper to handle both local storage paths and external links.
 * 
 * @param {string} path - The image path or URL
 * @returns {string|null} - The full URL to the image or null if path is missing
 */
export const getImageUrl = (path) => {
    if (!path || path === "") return null;

    // If it's an external link (Pixabay, Unsplash, etc.)
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }

    // Otherwise, assume it's a local path from the backend
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

    // Ensure the path starts with a slash if it doesn't have one
    const cleanPath = path.startsWith('/') ? path : `/${path}`;

    return `${baseUrl}${cleanPath}`;
};

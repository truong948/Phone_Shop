// Utility function to reset authentication state
export const resetAuth = () => {
    // Clear localStorage
    localStorage.removeItem('token');

    // Clear any cached data
    if (window.location) {
        window.location.reload();
    }
};

// Function to clear all authentication data
export const clearAllAuth = () => {
    // Clear localStorage completely
    localStorage.clear();

    // Clear sessionStorage
    sessionStorage.clear();

    // Reload page
    if (window.location) {
        window.location.reload();
    }
};

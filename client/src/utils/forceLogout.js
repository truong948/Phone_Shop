// Force logout and clear all authentication data
export const forceLogout = () => {
    console.log('🔄 Force logout - clearing all authentication data...');

    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.clear();

    // Clear sessionStorage
    sessionStorage.clear();

    // Clear any cached API headers
    if (window.api && window.api.defaults) {
        delete window.api.defaults.headers.common['Authorization'];
    }

    console.log('✅ All authentication data cleared');

    // Reload page to reset state
    window.location.reload();
};

// Auto-clear on import (for debugging)
if (typeof window !== 'undefined') {
    console.log('🧹 Auto-clearing authentication data...');
    localStorage.removeItem('token');
}

// Test authentication flow
export const testAuthFlow = () => {
    console.log('🧪 Testing Authentication Flow...');

    // Check localStorage
    const token = localStorage.getItem('token');
    console.log('Token in localStorage:', token ? 'exists' : 'null');

    // Check if token is valid JWT format
    if (token) {
        try {
            const parts = token.split('.');
            if (parts.length === 3) {
                const payload = JSON.parse(atob(parts[1]));
                console.log('Token payload:', payload);
                console.log('Token expires:', new Date(payload.exp * 1000));
                console.log('Token expired:', Date.now() > payload.exp * 1000);
            }
        } catch (error) {
            console.error('Invalid token format:', error);
        }
    }

    // Check current URL
    console.log('Current URL:', window.location.href);
    console.log('Current pathname:', window.location.pathname);

    return {
        hasToken: !!token,
        token,
        currentUrl: window.location.href
    };
};

// Auto-run test when imported
if (typeof window !== 'undefined') {
    testAuthFlow();
}

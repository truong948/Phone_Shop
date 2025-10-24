// Check authentication status and provide debugging info
export const checkAuthStatus = () => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    console.log('🔍 Authentication Status Check:');
    console.log('- Token exists:', !!token);
    console.log('- Token value:', token ? token.substring(0, 20) + '...' : 'null');
    console.log('- User data:', user);
    console.log('- Current URL:', window.location.href);

    return {
        hasToken: !!token,
        hasUser: !!user,
        token,
        user
    };
};

// Auto-run check
if (typeof window !== 'undefined') {
    checkAuthStatus();
}

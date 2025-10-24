import React, { useEffect } from 'react';

function ForceLogout() {
    useEffect(() => {
        // Force clear all authentication data on component mount
        console.log('🧹 ForceLogout: Clearing all authentication data...');

        // Clear localStorage
        localStorage.clear();

        // Clear sessionStorage
        sessionStorage.clear();

        // Clear any cached API headers
        if (window.api && window.api.defaults) {
            delete window.api.defaults.headers.common['Authorization'];
        }

        console.log('✅ ForceLogout: All authentication data cleared');
    }, []);

    return null; // This component doesn't render anything
}

export default ForceLogout;

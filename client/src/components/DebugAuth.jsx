import React from 'react';
import { useAuth } from '../context/AuthContext';

function DebugAuth() {
    const { user, loading, isAuthenticated, isAdmin } = useAuth();

    return (
        <div className="alert alert-info">
            <h6>🔍 Debug Authentication:</h6>
            <ul className="mb-0">
                <li><strong>Loading:</strong> {loading ? 'true' : 'false'}</li>
                <li><strong>User:</strong> {user ? JSON.stringify(user) : 'null'}</li>
                <li><strong>isAuthenticated:</strong> {isAuthenticated() ? 'true' : 'false'}</li>
                <li><strong>isAdmin:</strong> {isAdmin() ? 'true' : 'false'}</li>
                <li><strong>Token in localStorage:</strong> {localStorage.getItem('token') ? 'exists' : 'null'}</li>
            </ul>
        </div>
    );
}

export default DebugAuth;

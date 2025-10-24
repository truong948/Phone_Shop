import fetch from 'node-fetch';

async function testLogin() {
    try {
        console.log('🧪 Testing login...');

        // Test login
        const loginResponse = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: 'admin',
                password: 'admin123'
            })
        });

        const loginData = await loginResponse.json();
        console.log('Login response:', loginData);

        if (loginData.success) {
            const token = loginData.data.token;
            console.log('✅ Login successful, token:', token.substring(0, 20) + '...');

            // Test /me endpoint
            const meResponse = await fetch('http://localhost:3000/api/auth/me', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            const meData = await meResponse.json();
            console.log('Me response:', meData);
        }

    } catch (error) {
        console.error('❌ Test failed:', error);
    }
}

testLogin();

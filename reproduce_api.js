
require('dotenv').config();

const url = 'https://api.cloudflare.com/client/v4/accounts/3cce5a88886b46f56d9ff989b715a588/ai/run/@cf/meta/llama-3-8b-instruct';
const token = process.env.CLOUDFLARE_API_TOKEN;

const requestData = {
    stream: false,
    messages: [
        { role: 'system', content: 'You are a web security consaltunt' },
        {
            role: 'user',
            content: 'can you help me to have attack or prevent this test ',
        },
    ],
};

async function testApi() {
    try {
        console.log('Testing Cloudflare AI API...');
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestData)
        });

        console.log('API Call Status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('API Call Failed:', errorText);
        } else {
            const data = await response.json();
            console.log('Response Data:', JSON.stringify(data, null, 2));
        }
    } catch (error) {
        console.error('API Call Error:', error.message);
    }
}

testApi();

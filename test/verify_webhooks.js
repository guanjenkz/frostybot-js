const axios = require('axios');

// This is the key that you use in your TradingView alerts.
// Please configure this stub in your bot with your live API keys.
const STUB = 'test-binance';

// The base URL for your frostybot instance
const BASE_URL = 'http://127.0.0.1:80';

// Webhook commands to test
const webhooks = [
    // 1. Set leverage to 10x for BTCUSDT
    `trade:${STUB}:leverage symbol=BTCUSDT type=isolated leverage=10`,

    // 2. Open a small long position (e.g., $10 worth of BTC)
    // IMPORTANT: Make sure this amount is something you are comfortable testing with.
    // The 'amount' parameter is used here instead of 'quote' because the bot's order sizing is 'base'.
    `trade:${STUB}:long symbol=BTCUSDT amount=0.0002 direction=long`,

    // 3. Close the long position
    `trade:${STUB}:close symbol=BTCUSDT direction=long`,
];

// Function to send a webhook
async function sendWebhook(data) {
    try {
        console.log(`\n[TESTING] Sending webhook: "${data}"`);
        const response = await axios.post(`${BASE_URL}/frostybot`, data, {
            headers: { 'Content-Type': 'text/plain' }
        });
        console.log('[SUCCESS] Response from bot:');
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error(`[ERROR] Failed to send webhook: "${data}"`);
        if (error.response) {
            console.error('Error Response:', error.response.data);
        } else {
            console.error('Error Message:', error.message);
        }
    }
}

// Main function to run the tests
async function runTests() {
    console.log('Starting webhook verification script...');
    console.log('========================================');

    for (const webhook of webhooks) {
        await sendWebhook(webhook);
        // Wait for 2 seconds between commands to avoid API rate limits
        await new Promise(resolve => setTimeout(resolve, 2000));
    }

    console.log('\n========================================');
    console.log('Webhook verification script finished.');
    console.log('Please check the output above and your Binance account to confirm the test trades were executed correctly.');
}

runTests();
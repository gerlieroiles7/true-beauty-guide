# Meta Purchase Tracking Troubleshooting Guide

## Why Meta Purchase Events Aren't Reflecting

Based on the analysis of your code and the webhook payload, here are the most likely reasons why meta purchase tracking isn't working:

### 1. **Missing Environment Variables**

Your webhook requires these environment variables to be set:

```env
# Required for Facebook CAPI
NEXT_PUBLIC_FB_PIXEL_ID=your_facebook_pixel_id
FB_ACCESS_TOKEN=your_facebook_capi_access_token

# Optional for testing
FB_TEST_EVENT_CODE=your_test_event_code

# Required for Lemon Squeezy
LEMON_SQUEEZY_API_KEY=your_lemon_squeezy_api_key
LEMON_SQUEEZY_SIGNING_SECRET=your_lemon_squeezy_signing_secret
```

**To fix this:**
1. Create a `.env.local` file in your project root
2. Add the above variables with your actual values
3. Restart your development server

### 2. **Test Mode Configuration**

Your webhook is receiving test data (`"test_mode":true`). For test events to be processed by Facebook CAPI:

- You need a valid `FB_TEST_EVENT_CODE` from Facebook Events Manager
- Or remove the `test_event_code` from the payload for live events

### 3. **Facebook CAPI Setup Issues**

**Common Facebook CAPI problems:**
- Invalid access token
- Wrong pixel ID
- Missing permissions on the access token
- Domain not verified in Facebook Business Manager

### 4. **Data Extraction Issues**

The webhook payload structure has been updated to better handle the Lemon Squeezy data format, but you should verify:

- Email is being extracted correctly
- Purchase value is being extracted correctly
- Currency is being set properly

## How to Debug

### 1. Check Webhook Logs

Look at your server logs when a purchase is made. You should see:
- `📤 Sending to Facebook CAPI:` with the payload
- `📡 Facebook CAPI response status:` and response body
- Either `✅ Facebook CAPI successfully received the purchase event` or error messages

### 2. Verify Environment Variables

Add this to your webhook to check if variables are loaded:

```javascript
console.log("Environment check:", {
  pixelId: process.env.NEXT_PUBLIC_FB_PIXEL_ID ? "Set" : "Missing",
  accessToken: process.env.FB_ACCESS_TOKEN ? "Set" : "Missing",
  testCode: process.env.FB_TEST_EVENT_CODE ? "Set" : "Missing"
});
```

### 3. Test Facebook CAPI Directly

You can test your Facebook CAPI setup using curl:

```bash
curl -X POST \
  "https://graph.facebook.com/v18.0/YOUR_PIXEL_ID/events?access_token=YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "data": [{
      "event_name": "Purchase",
      "event_time": 1234567890,
      "user_data": {
        "em": ["test@example.com"],
        "client_ip_address": "127.0.0.1"
      },
      "custom_data": {
        "currency": "USD",
        "value": 25.00
      },
      "action_source": "website"
    }],
    "test_event_code": "YOUR_TEST_CODE"
  }'
```

## Expected Response

When working correctly, Facebook CAPI should respond with:

```json
{
  "events_received": 1
}
```

## Next Steps

1. **Set up environment variables** with your actual Facebook CAPI credentials
2. **Check Facebook Events Manager** to ensure your pixel and access token are configured correctly
3. **Test with a real purchase** (or valid test event code)
4. **Monitor the webhook logs** to see the exact response from Facebook

## Common Solutions

- **"Missing Facebook Pixel ID"**: Add `NEXT_PUBLIC_FB_PIXEL_ID` to your `.env.local`
- **"Missing Facebook Access Token"**: Add `FB_ACCESS_TOKEN` to your `.env.local`
- **"Invalid access token"**: Regenerate your Facebook CAPI access token
- **"Events not received"**: Check if you're in test mode and need a test event code 
# Email & SMS Configuration Guide

## Gmail Email Setup

### Step 1: Enable 2-Factor Authentication
1. Go to https://myaccount.google.com/security
2. Turn on 2-Step Verification

### Step 2: Generate App Password
1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" and "Other (custom name)"
3. Enter "PattasuWala App"
4. Copy the 16-character password

### Step 3: Update .env file
```
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
```

## Twilio SMS Setup

### Step 1: Create Twilio Account
1. Go to https://www.twilio.com/try-twilio
2. Sign up for free account
3. Verify your phone number

### Step 2: Get Credentials
1. Go to Twilio Console Dashboard
2. Copy Account SID and Auth Token
3. Get a Twilio phone number from Phone Numbers → Manage → Buy a number

### Step 3: Update .env file
```
TWILIO_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_TOKEN=your_auth_token_here
TWILIO_PHONE=+1234567890
```

## Alternative: Test Mode Configuration

For testing without real services, use these settings:

```
EMAIL_USER=test@example.com
EMAIL_PASS=testpass
TWILIO_SID=test
TWILIO_TOKEN=test
TWILIO_PHONE=+1234567890
```
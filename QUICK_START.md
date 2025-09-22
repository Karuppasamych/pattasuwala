# Quick Start Guide

## 1. Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend  
cd ../frontend
npm install
```

## 2. Configure Services

### Option A: Test Mode (No Setup Required)
The app works in test mode by default. Email/SMS will be logged to console.

### Option B: Real Services
Edit `backend/.env`:

**Gmail:**
- Enable 2FA: https://myaccount.google.com/security
- Get App Password: https://myaccount.google.com/apppasswords
- Replace: `EMAIL_USER=youremail@gmail.com` and `EMAIL_PASS=your-16-char-password`

**Twilio:**
- Sign up: https://twilio.com
- Get SID/Token from dashboard
- Buy phone number
- Replace: `TWILIO_SID`, `TWILIO_TOKEN`, `TWILIO_PHONE`

## 3. Run Application
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend  
npm run dev
```

## 4. Test the App
1. Open http://localhost:3000
2. Click any category
3. Add items to cart
4. Fill customer details and submit
5. Check console for email/SMS logs (test mode) or your email/phone (real mode)

## Troubleshooting
- **Email errors**: Check Gmail app password setup
- **SMS errors**: Verify Twilio credentials and phone number format (+1234567890)
- **Database**: Auto-created on first run with sample data
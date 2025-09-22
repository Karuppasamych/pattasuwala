# PattasuWala - Crackers Ecommerce Application

A complete ecommerce web application for a crackers company built with React frontend and Node.js backend.

## Features

- **Header with Banner**: Attractive header with company branding and banner image
- **5 Categories**: Sparklers, Rockets, Ground Spinners, Flower Pots, Bombs
- **Product Listing**: Click on category to view products with prices
- **Add to Cart**: Add items to shopping cart
- **Category Disable**: Categories get disabled when all items are ordered
- **Cart Summary**: View cart items and total price
- **Order Submission**: Customer details form and order processing
- **Email & SMS**: Automatic email and SMS notifications to customers

## Tech Stack

### Frontend
- React 18 with Vite
- Axios for API calls
- CSS Grid for responsive layout

### Backend
- Node.js with Express
- SQLite database
- Nodemailer for emails
- Twilio for SMS

## Setup Instructions

### 1. Install Dependencies

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Edit `backend/.env` file:
```
PORT=5000
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-app-password
TWILIO_SID=your-twilio-sid
TWILIO_TOKEN=your-twilio-token
TWILIO_PHONE=+1234567890
```

### 3. Email Setup (Gmail)
1. Enable 2-factor authentication on Gmail
2. Generate App Password: Google Account → Security → App passwords
3. Use the app password in EMAIL_PASS

### 4. SMS Setup (Twilio)
1. Create Twilio account at https://twilio.com
2. Get Account SID and Auth Token from dashboard
3. Get a Twilio phone number

### 5. Run the Application

**Start Backend:**
```bash
cd backend
npm start
```

**Start Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at http://localhost:3000

## Database Schema

The SQLite database includes:
- **categories**: Product categories
- **products**: Individual cracker items
- **orders**: Customer orders
- **order_items**: Order line items

## API Endpoints

- `GET /api/categories` - Get all categories
- `GET /api/products/:categoryId` - Get products by category
- `POST /api/orders` - Submit new order

## Usage Flow

1. User sees banner and 5 cracker categories
2. Click on category to view products
3. Add products to cart
4. View cart summary
5. Fill customer details and submit order
6. Receive email and SMS confirmation
7. Category becomes disabled if all items ordered

## Customization

- Update banner image URL in `src/App.jsx`
- Modify categories and products in `backend/database.js`
- Customize styling in `src/index.css`
- Add more product images by updating database
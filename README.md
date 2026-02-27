# 🥛 Nageshwarrao Dairy Farm - Milk Delivery System

A comprehensive React-based dairy farm milk delivery application that connects dairy farm owners with customers for seamless milk and dairy product delivery.

## 🌟 Key Features

### For Customers:
- **🔐 User Authentication** - Secure login and signup
- **🛒 Product Catalog** - Browse milk and dairy products
- **📦 Smart Cart** - Add items with quantity selector, modify quantities
- **📅 Subscription System** - Set up daily/weekly milk delivery subscriptions
- **🏠 Delivery Management** - Save delivery address and choose time slots
- **📊 Order History** - Track all past orders and their status with transaction IDs
- **👤 Profile Management** - Manage personal details and delivery address
- **💳 Multiple Payment Options** - Enhanced payment gateway with:
  - **💵 Cash on Delivery** - Pay when you receive
  - **📱 UPI Payment** - Google Pay, PhonePe, Paytm (with QR code & UPI ID)
  - **💳 Card Payment** - Visa, Mastercard, RuPay with secure form

### For Dairy Farm Owners:
- **👨‍💼 Admin Dashboard** - Complete order and subscription management
- **📈 Revenue Tracking** - Daily revenue and subscription analytics
- **📦 Order Management** - Update order status (Pending → Confirmed → Out for Delivery → Delivered)
- **📅 Subscription Overview** - View and manage all customer subscriptions
- **📊 Business Insights** - Active subscriptions count and daily revenue

## 🏗️ Project Structure

```
dairy-shop-app/
├── public/
│   ├── index.html          # HTML template
│   └── *.jpg               # Product images
├── src/
│   ├── components/
│   │   ├── Login.js        # Customer login
│   │   ├── Signup.js       # Customer registration
│   │   ├── Header.js       # Navigation header
│   │   ├── Milk.js         # Milk products with subscription
│   │   ├── Ghee.js         # Ghee & cream products
│   │   ├── Cart.js         # Enhanced cart with delivery details
│   │   ├── PaymentMethod.js # Advanced payment processing
│   │   ├── Profile.js      # Customer profile & delivery address
│   │   ├── MySubscriptions.js  # Manage subscriptions
│   │   ├── OrderHistory.js     # View order history
│   │   └── AdminDashboard.js   # Owner admin panel
│   ├── styles/
│   │   └── App.css         # Complete application styles
│   ├── App.js              # Main app with routing
│   └── index.js            # Entry point
├── server.js               # Backend API server
├── package.json            # Dependencies
└── README.md               # Documentation
```

## 📲 Installation

1. **Install dependencies:**
```bash
npm install
```

## 🚀 Running the Application

### Start the React Development Server (Port 3001):
```bash
npm start
```
The React app will open at http://localhost:3001

### Start the Backend Server (Port 3000):
```bash
npm run server
```
The API server will run at http://localhost:3000

**Note:** Make sure to start both servers for full functionality.

## 🔑 Admin Access

## 🔐 Admin Access

### For Dairy Farm Owners:
- Navigate to **login page** and click on "Access admin dashboard" link at the bottom
- Or go directly to `/admin` route
- **Admin Password:** `admin123`
- Access complete dashboard with order and subscription management
- **Note:** Admin panel is password-protected and NOT visible in customer navigation

## 📱 Application Routes

| Route | Description |
|-------|-------------|
| `/` | Customer Login (with Admin Link) |
| `/signup` | Customer Registration |
| `/milk` | Milk Products with Subscription |
| `/ghee` | Ghee & Cream Products |
| `/cart` | Shopping Cart & Checkout |
| `/profile` | Customer Profile & Address Management |
| `/subscriptions` | Manage Subscriptions (Pause/Resume/Cancel) |
| `/orders` | Order History & Tracking |
| `/admin` | 🔐 Admin Dashboard (Password Protected - For Owners Only) |

## 🎯 How It Works

### Customer Flow:
1. **Register/Login** → Create account or login as customer
2. **Browse Products** → View milk and dairy products
3. **Add to Cart / Subscribe** → Choose quantity and add items or set up subscription
4. **Update Profile** → Add delivery address and contact details
5. **Checkout** → Select delivery slot
6. **Payment** → Choose payment method (Cash/UPI/Card) and complete transaction
7. **Track Orders** → View order status, transaction ID, and history
8. **Manage Subscriptions** → Pause, resume, or cancel subscriptions

### Owner Flow:
1. **Login Page** → Click "Dairy Farm Owner?" link OR navigate to `/admin`
2. **Enter Admin Password** → Access restricted admin area
3. **View Statistics** → Check daily revenue and subscriptions
4. **Manage Orders** → Update order status (Pending → Confirmed → Out for Delivery → Delivered)
5. **Track Subscriptions** → Monitor active subscriptions and customer details

## ✨ Feature Highlights

### 🔢 Quantity Selection
- Increment/decrement quantity before adding to cart
- Modify quantities directly in cart

### 📅 Subscription System
- **Daily Delivery** - Set and forget milk delivery
- **Pause/Resume** - Flexible subscription management
- **Cancel Anytime** - No lock-in period

### � Advanced Payment System
- **Cash on Delivery (COD)**
  - No advance payment required
  - Pay exact amount on delivery
  - Convenient for all customers
  
- **UPI Payment**
  - QR Code scanning support
  - Direct UPI ID payment
  - Instant confirmation
  - Transaction ID tracking
  
- **Card Payment**
  - Secure card details form
  - Supports all major cards (Visa, Mastercard, RuPay)
  - Encrypted payment processing
  - CVV security validation
  - Transaction tracking

### �🕐 Delivery Slots
- Morning (6-8 AM)
- Morning (8-10 AM)
- Evening (4-6 PM)
- Evening (6-8 PM)

### 📦 Order Status Tracking
- ⏳ Pending
- ✅ Confirmed
- 🚚 Out for Delivery
- 📦 Delivered
- ❌ Cancelled

## 💻 Technologies Used

- **Frontend:** React 18, React Router DOM
- **Backend:** Express.js, PostgreSQL
- **Styling:** CSS3 with Grid & Flexbox
- **State Management:** React Hooks & LocalStorage
- **Authentication:** Simple password-based auth

## 🎨 Design Features

- Responsive design for mobile and desktop
- Modern UI with smooth transitions
- Color-coded status indicators
- Intuitive navigation
- Clean and professional layout

## 💾 Data Storage

Currently using **LocalStorage** for:
- User profile and authentication
- Shopping cart
- Order history
- Subscriptions

**Production Ready:** Backend API integration for PostgreSQL database

## 📝 Migration Notes

This application has been converted from static HTML files to a modern React application with:
- ✅ Component-based architecture
- ✅ React Router for navigation
- ✅ React hooks for state management
- ✅ Enhanced features for dairy delivery business
- ✅ Better code maintainability
- ✅ Improved user experience

## 🔐 Security Notes

For production deployment:
- Implement proper JWT-based authentication
- Move admin password to environment variables
- Add input validation and sanitization
- Implement HTTPS
- Use secure session management

## 🌟 Future Enhancements

- Mobile app version
- SMS/Email notifications
- Real-time order tracking
- Multiple payment gateway integration
- Customer reviews and ratings
- Loyalty program
- Referral system

## 📞 Support

For dairy farm owners interested in using this system, please contact through the application.

---

**Made with ❤️ for Nageshwarrao Dairy Farm**

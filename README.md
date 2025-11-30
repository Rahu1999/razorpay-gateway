# Razorpay Payment Gateway Integration

A full-stack e-commerce application demonstrating secure payment processing using Razorpay integration. This project features a modern Next.js frontend for product browsing and payments, and a robust Express.js backend with TypeORM for managing orders and transactions.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Usage](#usage)
- [Database](#database)
- [Project Architecture](#project-architecture)
- [Environment Variables](#environment-variables)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Frontend (Client)
- **Modern UI Components**: Built with Radix UI and Tailwind CSS for a polished user interface
- **Product Catalog**: Display products with images, descriptions, and pricing
- **Razorpay Integration**: Seamless payment checkout experience with the Razorpay SDK
- **Payment Verification**: Client-side validation and error handling for payments
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Type Safety**: Full TypeScript support for type-safe development

### Backend (Server)
- **RESTful API**: Express.js server with well-organized routing
- **Payment Processing**: Create orders and verify payments using Razorpay SDK
- **Database Management**: TypeORM integration with MySQL for data persistence
- **Order & Payment Tracking**: Store and manage order and payment records
- **User Management**: User entity relationships for order tracking
- **Security Features**: Helmet for security headers, CORS support, request logging with Morgan
- **Signature Verification**: HMAC SHA256 verification for secure payment validation

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14.2.3
- **UI Library**: React 18.3.1
- **Styling**: Tailwind CSS, PostCSS
- **Components**: Radix UI
- **Icons**: Lucide React
- **Language**: TypeScript 5
- **Package Manager**: npm

### Backend
- **Framework**: Express.js 5.1.0
- **ORM**: TypeORM 0.3.27
- **Database**: MySQL 2 (mysql2)
- **Language**: TypeScript 5.9.3
- **Payment SDK**: Razorpay 2.9.6
- **Server**: Node.js
- **Development**: Nodemon, ts-node
- **Security**: Helmet, CORS
- **Logging**: Morgan
- **API Client**: Axios

## 📁 Project Structure

```
razorpay-gateway/
├── client/                          # Next.js frontend application
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx          # Root layout component
│   │   │   └── page.tsx            # Home page with product listing & payment
│   │   ├── components/
│   │   │   ├── common/             # Reusable components
│   │   │   └── ui/                 # UI primitives (button, card, input)
│   │   ├── config/
│   │   │   └── api.ts              # API configuration
│   │   ├── data/
│   │   │   └── products.ts         # Product catalog data
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── lib/
│   │   │   └── utils.ts            # Utility functions
│   │   ├── services/               # API service functions
│   │   ├── styles/
│   │   │   └── globals.css         # Global styles
│   │   └── types/                  # TypeScript type definitions
│   ├── public/                      # Static assets
│   ├── package.json                # Frontend dependencies
│   ├── tsconfig.json               # TypeScript configuration
│   ├── tailwind.config.ts          # Tailwind CSS config
│   ├── postcss.config.mjs          # PostCSS configuration
│   └── next.config.mjs             # Next.js configuration
│
└── server/                          # Express.js backend application
    ├── src/
    │   ├── app.ts                  # Express app configuration
    │   ├── server.ts               # Server entry point
    │   ├── config/
    │   │   └── data-source.ts      # TypeORM database configuration
    │   ├── controllers/
    │   │   ├── payment.controller.ts    # Payment logic
    │   │   └── user.controller.ts       # User management
    │   ├── entities/
    │   │   ├── Order.ts            # Order database entity
    │   │   ├── Payment.ts          # Payment database entity
    │   │   └── User.ts             # User database entity
    │   ├── routes/
    │   │   ├── payment.routes.ts   # Payment API routes
    │   │   └── user.routes.ts      # User API routes
    │   ├── services/
    │   │   └── user.service.ts     # User business logic
    │   ├── types/
    │   │   └── razorpay.d.ts       # Razorpay type definitions
    │   └── utils/
    │       ├── testApi.ts          # API testing utilities
    │       └── initDb.ts           # Database initialization
    ├── dist/                        # Compiled JavaScript (generated)
    ├── package.json                # Backend dependencies
    └── tsconfig.json               # TypeScript configuration
```

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js**: v16 or higher
- **npm**: v7 or higher
- **MySQL**: v5.7 or higher (for database)
- **Git**: For version control

### Razorpay Account
- Create an account at [Razorpay](https://razorpay.com/)
- Generate API keys from the dashboard
- You'll need both Key ID and Key Secret

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Rahu1999/razorpay-gateway.git
cd razorpay-gateway
```

### 2. Setup Backend

```bash
cd server
npm install
```

### 3. Setup Frontend

```bash
cd ../client
npm install
```

## ⚙️ Configuration

### Backend Configuration

1. Create a `.env` file in the `server` directory:

```bash
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_NAME=razorpay_gateway
DB_SYNCHRONIZE=true

# Razorpay Configuration
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Server Configuration
PORT=5000
NODE_ENV=development
```

2. Initialize the database:

```bash
npm run init-db
```

### Frontend Configuration

1. Create a `.env.local` file in the `client` directory:

```bash
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000

# Razorpay Configuration
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
```

> **Note**: Environment variables prefixed with `NEXT_PUBLIC_` are exposed to the browser, so never include sensitive secrets here.

## 🚀 Running the Application

### Start the Backend Server

```bash
cd server
npm run dev
```

The backend server will start on `http://localhost:5000`

### Start the Frontend Application

In a new terminal:

```bash
cd client
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Build for Production

#### Backend
```bash
cd server
npm run build
npm start
```

#### Frontend
```bash
cd client
npm run build
npm start
```

## 📡 API Endpoints

### Payment Endpoints

#### Create Order
- **Method**: `POST`
- **Endpoint**: `/api/payment/order`
- **Description**: Creates a new order in Razorpay and stores it in the database
- **Request Body**:
  ```json
  {
    "amount": 1299,
    "currency": "INR",
    "userId": 1
  }
  ```
- **Response**:
  ```json
  {
    "id": "order_xxxxx",
    "entity": "order",
    "amount": 129900,
    "currency": "INR",
    "status": "created",
    "dbOrderId": 1
  }
  ```

#### Verify Payment
- **Method**: `POST`
- **Endpoint**: `/api/payment/verify`
- **Description**: Verifies payment signature and updates order status
- **Request Body**:
  ```json
  {
    "razorpay_order_id": "order_xxxxx",
    "razorpay_payment_id": "pay_xxxxx",
    "razorpay_signature": "signature_xxxxx"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Payment verified successfully",
    "success": true
  }
  ```

### User Endpoints

Additional user management endpoints can be found in `/api/users`

## 💳 Usage

### Making a Payment

1. **Browse Products**: Visit `http://localhost:3000` to see the product catalog
2. **Click "Buy Now"**: Click the "Buy Now" button on any product
3. **Complete Payment**: The Razorpay checkout modal will appear
4. **Enter Test Credentials**: Use Razorpay test credentials:
   - **Card Number**: 4111 1111 1111 1111
   - **Expiry**: Any future date (e.g., 12/25)
   - **CVV**: Any 3 digits (e.g., 123)
5. **Confirmation**: After successful payment, you'll see a success message

### Testing the API

```bash
cd server
npm run test-api
```

This will run predefined API tests for testing the payment endpoints.

## 🗄️ Database

### Database Schema

#### Orders Table
- `id` - Primary key (auto-increment)
- `user_id` - Foreign key to users
- `amount` - Order amount (decimal)
- `currency` - Currency code (default: INR)
- `razorpay_order_id` - Razorpay order ID
- `status` - Order status (created, paid, failed)
- `created_at` - Timestamp

#### Payments Table
- `id` - Primary key (auto-increment)
- `order_id` - Foreign key to orders
- `razorpay_payment_id` - Razorpay payment ID
- `razorpay_signature` - Payment signature
- `created_at` - Timestamp

#### Users Table
- `id` - Primary key (auto-increment)
- `name` - User name
- `email` - User email
- `phone` - Phone number
- `created_at` - Timestamp

### Entity Relationships

```
User
 ├─ One-to-Many: orders (User → Order)
 │
Order
 ├─ Many-to-One: user (Order → User)
 └─ One-to-Many: payments (Order → Payment)
 │
Payment
 └─ Many-to-One: order (Payment → Order)
```

## 🏗️ Project Architecture

### Frontend Architecture
- **Components**: Modular, reusable React components
- **Styling**: Utility-first CSS with Tailwind
- **State Management**: React hooks for local state
- **API Integration**: Fetch API for backend communication

### Backend Architecture
- **Controllers**: Business logic for payment and user management
- **Services**: Reusable business logic
- **Entities**: TypeORM models for database entities
- **Routes**: API endpoint definitions
- **Middleware**: CORS, helmet, request logging

### Security Flow
```
Frontend Request → Backend API → Razorpay SDK → Razorpay Server
                                        ↓
                                  Signature Generation
                                        ↓
                                Backend Verification
                                        ↓
                                Database Update
                                        ↓
                                Frontend Confirmation
```

## 🔐 Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USERNAME` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | `password123` |
| `DB_NAME` | Database name | `razorpay_gateway` |
| `RAZORPAY_KEY_ID` | Razorpay API Key ID | `rzp_test_xxxxx` |
| `RAZORPAY_KEY_SECRET` | Razorpay API Key Secret | `xxxxx` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |

### Frontend (.env.local)

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:5000` |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay Key ID | `rzp_test_xxxxx` |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 📞 Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

## 🔗 Useful Links

- [Razorpay Documentation](https://razorpay.com/docs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Documentation](https://expressjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

**Happy Coding! 🚀**

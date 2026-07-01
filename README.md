# CSK Mandi - Backend API

E-Commerce backend for CSK Mandi built with Node.js, Express, and MongoDB.

## Features

- User authentication (Register/Login)
- Product management
- Shopping cart & orders
- UPI payment integration
- Order tracking

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Rohan1957/CSK-Mandai-backend.git
cd CSK-Mandai-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/csk-mandi
JWT_SECRET=your_secret_key
```

5. Start MongoDB locally or use MongoDB Atlas

6. Start the server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product
- `PATCH /api/products/:id` - Update product

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user/:userId` - Get user orders
- `GET /api/orders` - Get all orders

### Payments
- `POST /api/payments/upi` - Process UPI payment
- `POST /api/payments/verify` - Verify payment

## License

MIT

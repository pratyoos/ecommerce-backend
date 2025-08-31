# Ecommerce Backend APIs (Express.js + TypeScript)

A secure and scalable ecommerce backend built using Express.js, TypeScript, MongoDB (Atlas), and JWT Authentication. Features comprehensive product management, order processing, user authentication, and file upload capabilities with ImageKit integration.

**Base URL:** [Ecommerce Backend API](http://localhost:5000)

## Features

- **User Authentication & Authorization**
  - User registration with OTP verification
  - JWT-based authentication
  - Role-based access control (User/Admin)
  - Profile management

- **Product Management**
  - Create, Read, Update, Delete (CRUD) products
  - Multiple image uploads with ImageKit
  - Category-based organization
  - Inventory management

- **Order System**
  - Complete order lifecycle management
  - Multiple payment methods (COD/Online)
  - Order status tracking
  - Shipping address management

- **Review System**
  - Product reviews with star ratings
  - User-generated content
  - Review moderation

- **File Management**
  - Image upload and storage
  - Gallery management
  - Secure file deletion

- **Email Integration**
  - OTP verification emails
  - Order confirmation emails
  - SMTP integration

## Source Code

```bash
git clone <your-repository-url>
cd ecommerce-backend
```

## Environment Variables

Create a `.env` file in the root:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=[your_frontend_url]
SMTP_HOST=your_smtp_host
SMTP_PORT=your_smtp_port
SMTP_USER=your_smtp_username
SMTP_PASS=your_smtp_password
IMAGE_KIT_ENDPOINT=your_imagekit_endpoint
IMAGE_KIT_PUBLIC_KEY=your_imagekit_public_key
IMAGE_KIT_PRIVATE_KEY=your_imagekit_private_key
```

## Running Locally

```bash
pnpm install
pnpm run dev
```

API will be available at `http://localhost:5000`

## API Endpoints

### Authentication Routes
**Base path:** `/api/v1/auth`

#### POST `/api/v1/auth/register`
Register a new user

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "OTP sent to your email",
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

#### POST `/api/v1/auth/login`
Login and receive JWT token

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "jwt_token_here"
  }
}
```

#### POST `/api/v1/auth/verifyotp`
Verify OTP for account activation

**Request Body:**
```json
{
  "email": "john@example.com",
  "otp": 123456
}
```

#### POST `/api/v1/auth/admin-login`
Admin login

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "adminpassword"
}
```

#### GET `/api/v1/auth/me`
Get logged-in user details (Protected)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### PUT `/api/v1/auth/edit-profile`
Edit user profile (Protected)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "name": "John Smith",
  "phone": "+1987654321"
}
```

#### GET `/api/v1/auth/all-users`
Get all users (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

### Product Routes
**Base path:** `/api/v1/products`

#### GET `/api/v1/products`
Fetch all products (Public)

**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `category`: Filter by category
- `search`: Search by product name

#### GET `/api/v1/products/:id`
Fetch a specific product by ID (Public)

#### POST `/api/v1/products`
Create a new product (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Request Body (multipart/form-data):**
```json
{
  "name": "Premium T-Shirt",
  "description": "High-quality cotton t-shirt",
  "category": "Clothing",
  "price": 29.99,
  "quantity": 100,
  "images": [image_files]
}
```

#### PUT `/api/v1/products/:id`
Update a product (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

#### DELETE `/api/v1/products/:id`
Delete a product (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

### Order Routes
**Base path:** `/api/v1/orders`

#### POST `/api/v1/orders`
Create a new order (Protected)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body (multipart/form-data):**
```json
{
  "products": [
    {
      "product": "product_id",
      "quantity": 2
    }
  ],
  "shippingAddress": {
    "ward": "Ward 1",
    "tole": "Main Street",
    "street": "123 Commerce Ave",
    "city": "New York",
    "district": "Manhattan",
    "state": "NY"
  },
  "paymentMethod": "cod",
  "payment_screenshot": [image_file] // Optional for online payments
}
```

#### GET `/api/v1/orders/my-orders`
Get user's orders (Protected)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### GET `/api/v1/orders/all-orders`
Get all orders (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

#### PATCH `/api/v1/orders/:orderId/status`
Update order status (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Request Body:**
```json
{
  "status": "shipped"
}
```

### Review Routes
**Base path:** `/api/v1/reviews`

#### POST `/api/v1/reviews`
Create a product review (Protected)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "productId": "product_id",
  "stars": 5,
  "description": "Excellent product quality!"
}
```

#### GET `/api/v1/reviews`
Get all reviews (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

#### GET `/api/v1/reviews/:id`
Get reviews for a specific product (Protected)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### DELETE `/api/v1/reviews/:id`
Delete a review (Protected)

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### File Management Routes
**Base path:** `/api/v1/file`

#### DELETE `/api/v1/file/delete-image`
Delete product image (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Request Body:**
```json
{
  "productId": "product_id",
  "fileId": "image_file_id"
}
```

### Gallery Routes
**Base path:** `/api/v1/gallery`

#### POST `/api/v1/gallery/upload`
Upload gallery image (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Request Body (multipart/form-data):**
```json
{
  "image": [image_file]
}
```

#### GET `/api/v1/gallery`
Get all gallery images (Public)

#### GET `/api/v1/gallery/:id`
Get specific gallery image (Public)

#### PUT `/api/v1/gallery/:id`
Update gallery image (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

#### DELETE `/api/v1/gallery/delete`
Delete gallery image (Admin only)

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Request Body:**
```json
{
  "fileId": "image_file_id"
}
```

## API Testing (Postman / Thunder Client)

1. **Register** → `/api/v1/auth/register`
2. **Verify OTP** → `/api/v1/auth/verifyotp`
3. **Login** → `/api/v1/auth/login` → copy JWT token
4. **Add Authorization:** `Bearer <jwt_token>` to all subsequent requests
5. **Test protected endpoints**

## Data Models

### User
- `name`: String (required)
- `email`: String (required, unique)
- `password`: String (required, hashed)
- `isVerified`: Boolean
- `otp`: Number (for verification)
- `otp_expiry`: Date
- `isAdmin`: Boolean
- `phone`: String

### Product
- `name`: String (required)
- `description`: String (required)
- `category`: String (required)
- `price`: Number (required)
- `quantity`: Number (required)
- `images`: Array of file objects
- `reviews`: Array of review references

### Order
- `user`: User reference (required)
- `products`: Array of order items
- `totalAmount`: Number (required)
- `status`: Enum (pending, processing, shipped, delivered, cancelled)
- `shippingAddress`: Shipping address object
- `paymentMethod`: Enum (cod, online)
- `payment_screenshot`: File object (optional)

### Review
- `product`: Product reference (required)
- `user`: User reference (required)
- `stars`: Number (1-5, required)
- `description`: String (required)

## Tech Stack

- **Runtime:** Node.js with Express.js
- **Language:** TypeScript
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT with bcrypt
- **File Upload:** Multer with ImageKit integration
- **Email:** Nodemailer with SMTP
- **Validation:** Express middleware
- **CORS:** Cross-origin resource sharing
- **Package Manager:** pnpm

## Project Structure

```
src/
├── app.ts                 # Express app configuration
├── server.ts              # Server entry point
├── config/                # Configuration files
│   ├── database.ts        # MongoDB connection
│   ├── env.ts             # Environment variables
│   ├── imagekit.ts        # ImageKit configuration
│   └── mail.ts            # Email configuration
├── controllers/           # Route controllers
├── middlewares/           # Custom middleware
├── models/                # MongoDB models
├── routes/                # API route definitions
├── types/                 # TypeScript type definitions
└── utils/                 # Utility functions
```

## Development

### Prerequisites
- Node.js (v18+)
- pnpm package manager
- MongoDB Atlas account
- ImageKit account (for image uploads)
- SMTP service (for emails)

### Available Scripts
- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Build TypeScript to JavaScript
- `pnpm start` - Start production server
- `pnpm watch` - Watch mode for TypeScript compilation

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- CORS configuration
- Input validation and sanitization
- Secure file upload handling
- OTP verification for user registration

## Error Handling

Comprehensive error handling middleware with:
- Operational vs Programming errors
- Custom error classes
- Consistent error response format
- Upload error handling for file operations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Author

Made with ❤️ by [Pratyoos](https://github.com/pratyoos)

---
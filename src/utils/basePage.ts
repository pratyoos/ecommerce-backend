export function basePage(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex" />
  <title>Ecommerce Backend APIs – Express.js + TypeScript</title>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <style>
    :root{
      --bg:#0b0f14; --panel:#0f1620; --text:#e6edf3; --muted:#9fb2c8;
      --accent:#7aa2f7; --border:#1f2a37; --code-bg:#0a1220;
      --ok:#22c55e; --warn:#eab308; --danger:#ef4444;
    }
    *{box-sizing:border-box}
    body{
      margin:0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial, "Noto Sans",
      "Apple Color Emoji", "Segoe UI Emoji"; background:var(--bg); color:var(--text);
    }
    .wrap{max-width:980px; margin:40px auto; padding:24px; background:var(--panel); border:1px solid var(--border); border-radius:20px}
    h1{font-size:34px; margin:0 0 10px}
    h2{margin-top:28px; font-size:24px}
    h3{margin-top:22px; font-size:20px}
    h4{margin-top:18px; font-size:18px}
    p,li{line-height:1.6; color:var(--muted)}
    a{color:var(--accent); text-decoration:none}
    a:hover{text-decoration:underline}
    code{font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace; font-size:0.95em}
    pre{background:var(--code-bg); padding:14px 16px; border-radius:14px; overflow:auto; border:1px solid var(--border)}
    pre code{white-space:pre}
    .hr{height:1px; background:var(--border); margin:24px 0}
    .pill{display:inline-block; background:#0c1a2b; border:1px solid var(--border); padding:2px 10px; border-radius:999px; font-size:12px; color:var(--muted); margin-right:6px}
    .kbd{border:1px solid var(--border); padding:0 6px; border-radius:6px; background:#0d1420}
    table{width:100%; border-collapse:collapse; margin:16px 0}
    th,td{padding:12px; text-align:left; border:1px solid var(--border); vertical-align:top}
    th{background:var(--code-bg); color:var(--text)}
    tr:nth-child(even){background:rgba(15,22,32,0.5)}
    .status{background:var(--code-bg); padding:16px; border-radius:8px; border:1px solid var(--border); margin:20px 0}
    .callout{border-left:4px solid var(--accent); padding:10px 12px; background:#0c1423; border-radius:10px}
    details{border:1px solid var(--border); border-radius:12px; padding:10px 12px; background:#0c1423; margin:10px 0}
    summary{cursor:pointer; color:var(--text); font-weight:600}
    .badges{display:flex; flex-wrap:wrap; gap:8px; margin:8px 0 0}
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Ecommerce Backend APIs (Express.js + TypeScript)</h1>
    <p>A secure and scalable ecommerce backend using Express.js, TypeScript, MongoDB (Atlas), JWT Auth, and ImageKit. Includes product management, order processing, user authentication with OTP, reviews, gallery, and robust file handling.</p>

    <div class="badges">
      <span class="pill">Express.js</span>
      <span class="pill">TypeScript</span>
      <span class="pill">MongoDB Atlas</span>
      <span class="pill">JWT</span>
      <span class="pill">Multer</span>
      <span class="pill">ImageKit</span>
      <span class="pill">SMTP</span>
      <span class="pill">pnpm</span>
    </div>

    <div class="status">
      <strong>Base URL:</strong> <a href="http://localhost:5000" target="_blank" rel="noopener">http://localhost:5000</a>
      <br />
      <strong>Author:</strong> <a href="https://github.com/pratyoos" target="_blank" rel="noopener">Pratyoos</a>
    </div>

    <h2>Features</h2>
    <h3>User Authentication & Authorization</h3>
    <ul>
      <li>Registration with <strong>OTP verification</strong></li>
      <li><strong>JWT</strong>-based authentication</li>
      <li><strong>Role-based</strong> access (User/Admin)</li>
      <li>Profile management</li>
    </ul>

    <h3>Product Management</h3>
    <ul>
      <li>Product <strong>CRUD</strong></li>
      <li>Multiple image uploads with <strong>ImageKit</strong></li>
      <li>Categories & inventory management</li>
    </ul>

    <h3>Order System</h3>
    <ul>
      <li>Full order lifecycle</li>
      <li>Payments: <strong>COD</strong> / Online</li>
      <li>Status tracking & shipping address</li>
    </ul>

    <h3>Reviews & Gallery</h3>
    <ul>
      <li>Product reviews with star ratings</li>
      <li>Moderation & user-generated content</li>
      <li>Public gallery with admin management</li>
    </ul>

    <div class="hr"></div>

    <h2>Source Code</h2>
    <pre><code>git clone &lt;your-repository-url&gt;
cd ecommerce-backend</code></pre>

    <h2>Environment Variables</h2>
    <p>Create a <code>.env</code> file in project root:</p>
    <pre><code>NODE_ENV=development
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
IMAGE_KIT_PRIVATE_KEY=your_imagekit_private_key</code></pre>

    <h2>Running Locally</h2>
    <pre><code>pnpm install
pnpm run dev</code></pre>
    <p>API: <code>http://localhost:5000</code></p>

    <div class="hr"></div>

    <h2>API Endpoints</h2>

    <h3>Authentication <span class="pill">/api/v1/auth</span></h3>
    <table>
      <thead><tr><th>Method</th><th>Path</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td>POST</td><td><code>/register</code></td><td>Register user (sends OTP)</td></tr>
        <tr><td>POST</td><td><code>/verifyotp</code></td><td>Verify OTP & activate account</td></tr>
        <tr><td>POST</td><td><code>/login</code></td><td>Login and receive JWT</td></tr>
        <tr><td>POST</td><td><code>/admin-login</code></td><td>Admin login</td></tr>
        <tr><td>GET</td><td><code>/me</code></td><td>Get logged-in user (Bearer token)</td></tr>
        <tr><td>PUT</td><td><code>/edit-profile</code></td><td>Edit profile (Bearer token)</td></tr>
        <tr><td>GET</td><td><code>/all-users</code></td><td>List all users (Admin)</td></tr>
      </tbody>
    </table>

    <details>
      <summary>Auth Examples (request/response)</summary>
      <h4>Register</h4>
      <pre><code>{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "phone": "+1234567890"
}</code></pre>
      <pre><code>{
  "success": true,
  "message": "OTP sent to your email",
  "data": { "user": { "id": "user_id", "name": "John Doe", "email": "john@example.com" } }
}</code></pre>

      <h4>Login</h4>
      <pre><code>{
  "email": "john@example.com",
  "password": "securepassword123"
}</code></pre>
      <pre><code>{
  "success": true,
  "message": "Login successful",
  "data": { "user": { "id": "user_id", "name": "John Doe", "email": "john@example.com" }, "token": "jwt_token_here" }
}</code></pre>
    </details>

    <h3>Products <span class="pill">/api/v1/products</span></h3>
    <table>
      <thead><tr><th>Method</th><th>Path</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td>GET</td><td><code>/</code></td><td>List products (<code>page</code>, <code>limit</code>, <code>category</code>, <code>search</code>)</td></tr>
        <tr><td>GET</td><td><code>/:id</code></td><td>Get product by ID</td></tr>
        <tr><td>POST</td><td><code>/</code></td><td>Create product (Admin, multipart images)</td></tr>
        <tr><td>PUT</td><td><code>/:id</code></td><td>Update product (Admin)</td></tr>
        <tr><td>DELETE</td><td><code>/:id</code></td><td>Delete product (Admin)</td></tr>
      </tbody>
    </table>

    <details>
      <summary>Create Product – multipart/form-data body</summary>
      <pre><code>{
  "name": "Premium T-Shirt",
  "description": "High-quality cotton t-shirt",
  "category": "Clothing",
  "price": 29.99,
  "quantity": 100,
  "images": [image_files]
}</code></pre>
    </details>

    <h3>Orders <span class="pill">/api/v1/orders</span></h3>
    <table>
      <thead><tr><th>Method</th><th>Path</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td>POST</td><td><code>/</code></td><td>Create order (Bearer token, optional payment_screenshot)</td></tr>
        <tr><td>GET</td><td><code>/my-orders</code></td><td>User's orders (Bearer token)</td></tr>
        <tr><td>GET</td><td><code>/all-orders</code></td><td>All orders (Admin)</td></tr>
        <tr><td>PATCH</td><td><code>/:orderId/status</code></td><td>Update status (Admin)</td></tr>
      </tbody>
    </table>

    <details>
      <summary>Create Order – example body</summary>
      <pre><code>{
  "products": [ { "product": "product_id", "quantity": 2 } ],
  "shippingAddress": {
    "ward": "Ward 1",
    "tole": "Main Street",
    "street": "123 Commerce Ave",
    "city": "New York",
    "district": "Manhattan",
    "state": "NY"
  },
  "paymentMethod": "cod",
  "payment_screenshot": [image_file]
}</code></pre>
    </details>

    <h3>Reviews <span class="pill">/api/v1/reviews</span></h3>
    <table>
      <thead><tr><th>Method</th><th>Path</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td>POST</td><td><code>/</code></td><td>Create review (Bearer token)</td></tr>
        <tr><td>GET</td><td><code>/</code></td><td>All reviews (Admin)</td></tr>
        <tr><td>GET</td><td><code>/:id</code></td><td>Reviews for a product (Bearer token)</td></tr>
        <tr><td>DELETE</td><td><code>/:id</code></td><td>Delete review (Bearer token)</td></tr>
      </tbody>
    </table>

    <details>
      <summary>Create Review – example body</summary>
      <pre><code>{
  "productId": "product_id",
  "stars": 5,
  "description": "Excellent product quality!"
}</code></pre>
    </details>

    <h3>File Management <span class="pill">/api/v1/file</span></h3>
    <table>
      <thead><tr><th>Method</th><th>Path</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td>DELETE</td><td><code>/delete-image</code></td><td>Delete product image (Admin)</td></tr>
      </tbody>
    </table>
    <details>
      <summary>Delete Image – example body</summary>
      <pre><code>{
  "productId": "product_id",
  "fileId": "image_file_id"
}</code></pre>
    </details>

    <h3>Gallery <span class="pill">/api/v1/gallery</span></h3>
    <table>
      <thead><tr><th>Method</th><th>Path</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td>POST</td><td><code>/upload</code></td><td>Upload gallery image (Admin, multipart)</td></tr>
        <tr><td>GET</td><td><code>/</code></td><td>Get all gallery images (Public)</td></tr>
        <tr><td>GET</td><td><code>/:id</code></td><td>Get specific gallery image (Public)</td></tr>
        <tr><td>PUT</td><td><code>/:id</code></td><td>Update gallery image (Admin)</td></tr>
        <tr><td>DELETE</td><td><code>/delete</code></td><td>Delete gallery image (Admin)</td></tr>
      </tbody>
    </table>
    <details>
      <summary>Delete Gallery Image – example body</summary>
      <pre><code>{
  "fileId": "image_file_id"
}</code></pre>
    </details>

    <div class="hr"></div>

    <h2>API Testing (Postman / Thunder Client)</h2>
    <ol>
      <li>Register → <code>/api/v1/auth/register</code></li>
      <li>Verify OTP → <code>/api/v1/auth/verifyotp</code></li>
      <li>Login → <code>/api/v1/auth/login</code> and copy JWT</li>
      <li>Add Header: <code>Authorization: Bearer &lt;jwt_token&gt;</code></li>
      <li>Test protected/admin endpoints</li>
    </ol>

    <h2>Data Models (Mongoose)</h2>
    <ul>
      <li><strong>User</strong>: <code>name</code>, <code>email</code> (unique), <code>password</code> (hashed), <code>isVerified</code>, <code>otp</code>, <code>otp_expiry</code>, <code>isAdmin</code>, <code>phone</code></li>
      <li><strong>Product</strong>: <code>name</code>, <code>description</code>, <code>category</code>, <code>price</code>, <code>quantity</code>, <code>images[]</code>, <code>reviews[]</code></li>
      <li><strong>Order</strong>: <code>user</code>, <code>products[]</code>, <code>totalAmount</code>, <code>status</code> (pending/processing/shipped/delivered/cancelled), <code>shippingAddress</code>, <code>paymentMethod</code> (cod/online), <code>payment_screenshot</code></li>
      <li><strong>Review</strong>: <code>product</code>, <code>user</code>, <code>stars (1–5)</code>, <code>description</code></li>
    </ul>

    <h2>Tech Stack</h2>
    <ul>
      <li><strong>Runtime:</strong> Node.js (Express.js)</li>
      <li><strong>Language:</strong> TypeScript</li>
      <li><strong>DB:</strong> MongoDB (Mongoose)</li>
      <li><strong>Auth:</strong> JWT + bcrypt</li>
      <li><strong>Upload:</strong> Multer + ImageKit</li>
      <li><strong>Email:</strong> Nodemailer (SMTP)</li>
      <li><strong>Validation:</strong> Express middleware</li>
      <li><strong>CORS</strong> enabled</li>
      <li><strong>Package Manager:</strong> pnpm</li>
    </ul>

    <h2>Project Structure</h2>
    <pre><code>src/
├── app.ts                 # Express app configuration
├── server.ts              # Server entry point
├── config/
│   ├── database.ts        # MongoDB connection
│   ├── env.ts             # Environment variables
│   ├── imagekit.ts        # ImageKit configuration
│   └── mail.ts            # Email configuration
├── controllers/           # Route controllers
├── middlewares/           # Custom middleware
├── models/                # MongoDB models
├── routes/                # API route definitions
├── types/                 # TypeScript type definitions
└── utils/                 # Utility functions</code></pre>

    <h2>Development Scripts</h2>
    <ul>
      <li><code>pnpm dev</code> – Start dev server with hot reload</li>
      <li><code>pnpm build</code> – Compile TypeScript</li>
      <li><code>pnpm start</code> – Start production server</li>
      <li><code>pnpm watch</code> – Watch TS compilation</li>
    </ul>

    <h2>Security</h2>
    <ul>
      <li>JWT auth, bcrypt password hashing</li>
      <li>Role-based access control</li>
      <li>CORS configuration</li>
      <li>Input validation & sanitization</li>
      <li>Safe multipart uploads & secure deletion</li>
      <li>OTP verification on signup</li>
    </ul>

    <h2>Error Handling</h2>
    <ul>
      <li>Centralized error middleware</li>
      <li>Operational vs programming error distinction</li>
      <li>Consistent error response shape</li>
      <li>Upload-specific error handling</li>
    </ul>

    <h2>Contributing</h2>
    <ol>
      <li>Fork the repo</li>
      <li>Create a feature branch</li>
      <li>Make changes & add tests (if any)</li>
      <li>Open a pull request</li>
    </ol>

    <div class="hr"></div>
    <p>Made with ❤️ by <a href="https://github.com/pratyoos" target="_blank" rel="noopener">Pratyoos</a></p>
  </div>
</body>
</html>`;
}
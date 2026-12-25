<div align="center">

<img src="https://img.shields.io/badge/FOBISH-COSMETICS-D98E9A?style=for-the-badge&labelColor=302329" />

# 🌸 FOBISH COSMETICS

### ✨ Your Beauty. Your Style. Your Shopping Experience.

**A Modern Skincare & Haircare E-Commerce Application**

<br/>

<a href="#">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=for-the-badge&logo=angular&logoColor=white" />
</a>
<a href="#">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
</a>
<a href="#">
  <img src="https://img.shields.io/badge/RxJS-B7178C?style=for-the-badge&logo=reactivex&logoColor=white" />
</a>
<a href="#">
  <img src="https://img.shields.io/badge/JSON_Server-333333?style=for-the-badge&logo=json&logoColor=white" />
</a>
<a href="#">
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" />
</a>

<br/><br/>

| 🛍️ E-Commerce | 🔐 Authentication | 🛒 Shopping Cart | 📦 Order Management |
|:---:|:---:|:---:|:---:|

</div>

---

## 🌷 About The Project

**Fobish Cosmetics** is a skincare and haircare e-commerce frontend application built with **Angular 21** and **TypeScript**.

It provides a modern shopping experience where users can explore beauty products, search and filter collections, view product details, manage their shopping cart, and track their orders.

The application currently uses **JSON Server** as a mock backend for data management and API simulation.

---

## ✨ Key Features

<table>
<tr>
<td width="50%">

### 🔐 Authentication
- User Registration
- User Login
- Form Validation
- Session Management
- Protected Routes

</td>
<td width="50%">

### 💄 Product Catalog
- Browse Products
- Search by Name
- Category Filtering
- Product Details
- Stock Information

</td>
</tr>
<tr>
<td width="50%">

### 🛒 Shopping Cart
- View Cart Items
- Update Quantities
- Remove Products
- Calculate Totals

</td>
<td width="50%">

### 📦 Orders & Profile
- View Previous Orders
- Order Status
- Order Details
- User Profile
- Logout

</td>
</tr>
</table>

---

## 🧭 Application Navigation

| 🖥️ Page | 🔗 Route | 📝 Description |
|:---|:---|:---|
| 🔑 Login | `/login` | Authenticate existing users |
| 📝 Register | `/register` | Create a new account |
| 🏠 Home | `/home` | Explore the storefront |
| 💄 Products | `/products` | Browse, search, and filter products |
| 🔍 Product Details | `/products/:id` | Explore product information |
| 🛒 Cart | `/cart` | Manage shopping cart items |
| 📦 Orders | `/orders` | View order history |
| 👤 Profile | `/profile` | View account information |
| 🚫 Not Found | `**` | Handle unknown routes |

---

## 🧰 Technologies & Tools

<div align="center">

| Technology | Usage |
|:---|:---|
| <img src="https://cdn.simpleicons.org/angular/DD0031" width="20"/> **Angular 21** | Frontend Framework |
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="20"/> **TypeScript** | Programming Language |
| <img src="https://cdn.simpleicons.org/rxjs/B7178C" width="20"/> **RxJS** | Reactive Programming |
| **Angular Router** | Application Navigation |
| **Reactive Forms** | Form Handling & Validation |
| **HttpClient** | HTTP Communication |
| **JSON Server** | Mock REST API |
| <img src="https://cdn.simpleicons.org/vitest/6E9F18" width="20"/> **Vitest** | Testing |
| **HTML5 & CSS3** | Structure & Styling |
| **Cloudinary** | Product & User Images |

</div>

---

## 🏗️ Project Architecture

```text
src/
└── app/
    │
    ├── 📁 components/
    │   ├── 🏠 home/
    │   ├── 💄 products/
    │   ├── 🔍 product-details/
    │   ├── 🛒 cart/
    │   ├── 📦 orders/
    │   ├── 👤 profile/
    │   ├── 🔑 login/
    │   └── 📝 register/
    │
    ├── 📁 services/
    │   ├── Authentication
    │   ├── Products
    │   ├── Cart
    │   └── Orders
    │
    ├── 📁 models/
    │   ├── Cart Models
    │   └── Order Models
    │
    ├── 📁 interceptors/
    │
    ├── 🛡️ auth-guard.ts
    ├── 🧭 app-routing-module.ts
    └── ⚙️ app-module.ts
```

### 🔄 Application Workflow

```mermaid
flowchart TD
    A([🌸 Start Application]) --> B{Authenticated?}

    B -->|No| C[🔑 Login / Register]
    C --> D[💾 Save User Session]
    D --> E[🏠 Home Page]

    B -->|Yes| E

    E --> F[💄 Browse Products]
    F --> G[🔍 Product Details]
    G --> H[🛒 Shopping Cart]
    H --> I[📦 Orders]
    I --> J[👤 User Profile]

    style A fill:#FADCE2,stroke:#D98E9A,color:#302329
    style E fill:#FADCE2,stroke:#D98E9A,color:#302329
    style H fill:#FADCE2,stroke:#D98E9A,color:#302329
```

---

## 🔌 Mock API Integration

**JSON Server** simulates the backend API.

<div align="center">

### 🌐 API Base URL

`http://localhost:3000`

</div>

### 📊 Database Collections

| Collection | Description |
|:---|:---|
| 👥 `users` | User accounts and roles |
| 💄 `products` | Skincare and haircare products |
| 🛒 `cart` | Shopping cart data |
| 📦 `orders` | Customer orders |

### 🔗 Available Endpoints

| Method | Endpoint | Function |
|:---:|:---|:---|
| 🟢 GET | `/users?email=...` | Find User |
| 🔵 POST | `/users` | Register User |
| 🟢 GET | `/products` | Get Products |
| 🟢 GET | `/products/:id` | Get Product Details |
| 🟢 GET | `/cart?userId=...` | Get User Cart |
| 🟡 PATCH | `/cart/:id` | Update Cart Item |
| 🔴 DELETE | `/cart/:id` | Remove Cart Item |
| 🟢 GET | `/orders?userId=...` | Get User Orders |

---

## 🔐 Authentication & Route Protection

The application uses Angular Reactive Forms for registration and login.

### Registration Validation

| Field | Validation |
|:---|:---|
| 👤 Name | Minimum 3 characters |
| 📧 Email | Valid email format |
| 🔒 Password | Minimum 8 characters |
| 🔁 Confirm Password | Must match password |

### 💾 Local Storage

After successful login, the application stores:

- `userId`
- `userName`
- `currentUser`

### 🛡️ Auth Guard

The `authGuard` protects the following routes:

- `/products`
- `/cart`
- `/orders`
- `/profile`

It checks whether `userId` exists in Local Storage.

> ⚠️ **Security:** This is a frontend-only authentication flow. It is not a replacement for secure server-side authentication and authorization.

---

## 🚀 Getting Started

### 📋 Prerequisites

- Node.js
- npm
- Angular CLI (if required by the development workflow)

### 1️⃣ Clone Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2️⃣ Navigate to Project

```bash
cd Angular-Ecommerce
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Start JSON Server

```bash
npx json-server db.json --port 3000
```

### 5️⃣ Start Angular Application

```bash
npm start
```

### 6️⃣ Open In Browser

<div align="center">

🌐 **Frontend**

`http://localhost:4200`

🔌 **Mock API**

`http://localhost:3000`

</div>

---

## ⚠️ Current Limitations & Future Improvements

| Area | Current Status | Planned Improvement |
|:---|:---|:---|
| 🛒 Cart | Add to Cart is not fully persisted | Complete JSON Server integration |
| 👤 User Data | Some operations use fixed user ID | Use authenticated user ID |
| 📦 Checkout | Not fully implemented | Complete checkout workflow |
| 📊 Inventory | Frontend stock checks | Backend stock validation |
| 👑 Admin | No admin dashboard | Build management dashboard |
| 🔐 Authentication | Frontend-only | Secure JWT authentication |
| 🔒 Passwords | Not production-ready | Secure password hashing |
| 🗄️ Database | JSON Server | Production database |
| 🧪 Testing | Testing infrastructure configured | Expand automated coverage |
| 🌐 Fonts | External Google Fonts dependency | Add local font assets |

---

## 🧪 Testing

The project uses **Vitest** and Angular Testing Environment.

Future test coverage can include:

- Authentication and registration.
- Form validation.
- Auth Guard behavior.
- Product search and filtering.
- Cart operations.
- Order management.

---

## 🔮 Future Development

- Integrate with an ASP.NET Core Web API.
- Implement secure JWT authentication.
- Complete shopping cart persistence.
- Implement checkout and order creation.
- Add an Admin Dashboard.
- Implement server-side inventory management.
- Expand automated testing.

---

## 👩‍💻 Author

<div align="center">

### Esraa Hamada

**Junior Full-Stack .NET Developer**

<a href="https://github.com/esraahamada260">
  <img src="https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github" />
</a>

<a href="https://www.linkedin.com/in/esraa-hamada-3494b6245/">
  <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin" />
</a>

</div>

---

<div align="center">

### 🌸 FOBISH COSMETICS

*Beauty meets technology.*

**Made with Angular & TypeScript**

</div>

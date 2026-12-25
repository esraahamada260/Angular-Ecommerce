<div align="center">

# Fobish Cosmetics

### Beauty, Skincare & Haircare E-Commerce

An Angular-powered e-commerce storefront for exploring skincare and haircare products, managing shopping carts, and tracking orders.

<br>

![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Development-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-Reactive_Programming-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)
![JSON Server](https://img.shields.io/badge/JSON_Server-Mock_API-333333?style=for-the-badge)
![Vitest](https://img.shields.io/badge/Vitest-Testing-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

<br>

**Discover your beauty essentials through a modern and user-friendly shopping experience.**

</div>

---

## Overview

**Fobish Cosmetics** is a frontend e-commerce application designed for browsing and purchasing skincare and haircare products.

Built with **Angular 21 and TypeScript**, the application provides a structured shopping experience with user registration, login, product browsing, search and filtering, product details, shopping cart, order history, and profile management.

The application currently uses **JSON Server as a mock backend** to simulate API requests and store development data.

### Key Highlights

- User registration and login.
- Product catalog with search and category filtering.
- Individual product details.
- Shopping cart interface and quantity management.
- Order history and order details.
- User profile management.
- Route protection using Angular Guards.
- Reactive state management with RxJS.

---

## Application Features

### 1. Authentication

- User registration with form validation.
- Login using email and password.
- Password confirmation during registration.
- Validation and error messages.
- Store user session information in Local Storage.
- Route protection for authenticated users.

### 2. Home Page

- Main promotional banner.
- Brand highlights and shopping benefits.
- Product collections.
- Featured shopping experience.

### 3. Products

- Display available products.
- Search products by name.
- Filter products by category.
- Navigate to individual product details.
- Display prices, ratings, and stock information.

### 4. Product Details

- Product name and description.
- Product price.
- Product rating.
- Available stock.
- Quantity selection.
- Stock availability validation.

### 5. Shopping Cart

- Display cart items.
- View product prices and quantities.
- Update product quantities.
- Remove products from the cart.
- Calculate item totals and order totals.

> **Current implementation note:** The Add to Cart action currently updates the Angular cart counter, but cart item persistence through JSON Server is not fully implemented.

### 6. Orders

- Display previous orders.
- View order status.
- Show order creation date.
- Display order total.
- Open individual order details and view included items.

### 7. User Profile

- Display user information.
- Show name and email.
- Display profile image.
- Show user role.
- Logout functionality.

### 8. Not Found Page

- Handle unknown application routes.
- Display a dedicated Not Found page.

---

## Application Pages & Routes

| Page | Route | Description |
|---|---|---|
| Login | `/login` | User authentication and validation. |
| Register | `/register` | Create a new user account. |
| Home | `/home` | Main storefront and featured collections. |
| Products | `/products` | Browse, search, and filter products. |
| Product Details | `/products/:id` | View product information and stock. |
| Cart | `/cart` | Manage shopping cart items. |
| Orders | `/orders` | View orders and their details. |
| Profile | `/profile` | View account information. |
| Not Found | Any unknown route | Display a Not Found page. |

---

## User Roles

The project defines two user roles:

| Role | Description |
|---|---|
| `user` | Can access the shopping experience, browse products, manage the available cart interface, view orders, and access the profile page. |
| `admin` | Exists as a role value in the mock user data, but does not currently have a dedicated admin dashboard or administrative permissions. |

Newly registered accounts are assigned the `user` role.

> **Note:** The current role implementation is part of the mock application data and does not represent secure role-based authorization.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Angular 21 | Frontend framework |
| TypeScript | Application programming language |
| Angular Router | Client-side navigation |
| Reactive Forms | Registration and login form handling |
| Template-driven Forms | Form handling where applicable |
| RxJS | Reactive programming |
| BehaviorSubject | Tracking authentication and cart state |
| Angular HttpClient | Communicating with the JSON API |
| HTML5 | Application structure |
| CSS3 | Custom styling and responsive interface |
| JSON Server | Mock backend and development API |
| Vitest | Testing framework |
| Google Fonts | Typography |
| Cloudinary | Product and user image assets |

**UI Approach:** Custom CSS with Bootstrap-like styling patterns. No external UI component library is currently installed.

---

## Project Structure

The application is organized inside `src/app`:

```text
src/
└── app/
    │
    ├── components/
    │   ├── home/
    │   ├── products/
    │   ├── product-details/
    │   ├── cart/
    │   ├── orders/
    │   ├── profile/
    │   ├── login/
    │   ├── register/
    │   └── ...
    │
    ├── services/
    │   ├── authentication services
    │   ├── product services
    │   ├── cart services
    │   └── order services
    │
    ├── models/
    │   ├── cart models
    │   └── order models
    │
    ├── interceptors/
    │
    ├── auth-guard.ts
    │
    ├── app-routing-module.ts
    │
    └── app-module.ts
```

### Main Application Modules

| Component | Responsibility |
|---|---|
| Components | Application pages and user interface. |
| Services | Authentication, products, cart, and order operations. |
| Models | Data structures for cart and orders. |
| Interceptors | Handle user data in HTTP responses. |
| Auth Guard | Restrict access to protected routes. |
| App Routing Module | Define application navigation. |
| App Module | Register application components, services, and forms. |

---

## Data & API Integration

The application uses **JSON Server** as a mock REST API.

The development database is stored in:

```text
db.json
```

### Database Collections

| Collection | Description |
|---|---|
| `users` | User accounts and roles. |
| `products` | Product information. |
| `orders` | Customer orders. |
| `cart` | Shopping cart data. |

### API Base URL

```text
http://localhost:3000
```

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users?email=...` | Find a user by email. |
| POST | `/users` | Create a new user. |
| GET | `/products` | Retrieve all products. |
| GET | `/products/:id` | Retrieve product details. |
| GET | `/cart?userId=...` | Retrieve cart items for a user. |
| PATCH | `/cart/:id` | Update a cart item. |
| DELETE | `/cart/:id` | Remove a cart item. |
| GET | `/orders?userId=...` | Retrieve orders for a user. |

> The API currently provides mock data operations. Some shopping cart and checkout operations are not fully connected to persistent backend functionality.

---

## Authentication Flow

The application implements a basic frontend authentication flow.

### Registration

The registration form uses Angular Reactive Forms with the following validation rules:

| Field | Validation |
|---|---|
| Name | Minimum 3 characters. |
| Email | Must be a valid email address. |
| Password | Minimum 8 characters. |
| Confirm Password | Must match the password field. |

New accounts are registered with the `user` role.

### Login

The login process:

1. Retrieves the user using the entered email.
2. Checks the password in Angular.
3. Saves user information after successful login.
4. Updates the application authentication state.

The following values are stored in Local Storage:

- `userId`
- `userName`
- `currentUser`

### Route Protection

The application uses `authGuard` to protect selected routes:

- `/products`
- `/cart`
- `/orders`
- `/profile`

The guard checks for the existence of `userId` in Local Storage before allowing navigation.

> **Security Note:** This is a frontend-only authentication mechanism. Password verification and Local Storage checks are not secure substitutes for server-side authentication and authorization.

---

## Reactive State Management

The application uses RxJS and `BehaviorSubject` to manage selected application states.

Examples include:

- Tracking the current authentication state.
- Updating the shopping cart counter.
- Notifying subscribed components when relevant state changes.

This allows different components to react to state updates without relying entirely on direct component-to-component communication.

---

## Getting Started

Follow these steps to run the application locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- Angular CLI (if required by your development workflow)

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd Angular-Ecommerce
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start JSON Server

Open a terminal and run:

```bash
npx json-server db.json --port 3000
```

The mock API will be available at:

```text
http://localhost:3000
```

### 5. Start the Angular Application

Open another terminal and run:

```bash
npm start
```

### 6. Open the Application

Navigate to:

```text
http://localhost:4200
```

The application should now be running locally.

---

## Testing

The project uses:

- Vitest.
- Angular Testing Environment.

The testing setup provides a foundation for testing Angular application functionality.

Potential areas for additional test coverage include:

- Login and registration validation.
- Authentication state.
- Route guards.
- Product filtering and searching.
- Shopping cart operations.
- Order management.

---

## Current Limitations & Future Improvements

The current version provides a functional frontend prototype. The following improvements are planned to make the application more complete and production-ready.

| Area | Current Status | Future Improvement |
|---|---|---|
| Shopping Cart | Add to Cart does not consistently persist items to JSON Server. | Complete cart API integration. |
| User Data | Some operations rely on a fixed user ID. | Associate all data with the authenticated user ID. |
| Checkout | Order creation is not fully implemented. | Implement a complete checkout workflow. |
| Inventory | Stock is displayed and quantity is checked in the interface. | Validate and update stock through the backend. |
| Admin Dashboard | No dedicated admin interface. | Build product, user, and order management pages. |
| Authentication | Basic frontend authentication. | Implement secure backend authentication using JWT. |
| Password Security | Password handling is not production-ready. | Use secure server-side password hashing. |
| Route Security | Guard relies on Local Storage. | Enforce authentication and authorization on the backend. |
| Cart Validation | Additional server-side validation is required. | Prevent invalid products and quantities exceeding available stock. |
| Database | Uses JSON Server for mock data. | Integrate a production database and backend API. |
| Testing | Testing infrastructure is configured. | Expand unit and integration test coverage. |
| Fonts | External Google Fonts require internet access. | Add local font assets or provide reliable fallbacks. |

---

## Future Development

Potential next steps include:

- Integrating the Angular frontend with a dedicated ASP.NET Core Web API.
- Implementing secure JWT authentication.
- Completing persistent shopping cart functionality.
- Building a complete checkout and order placement workflow.
- Adding an admin dashboard.
- Implementing server-side inventory management.
- Expanding automated testing.

---

## Author

<div align="center">

### Esraa Hamada

Junior Full-Stack .NET Developer

[![GitHub](https://img.shields.io/badge/GitHub-esraahamada260-181717?style=for-the-badge&logo=github)](https://github.com/esraahamada260)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/esraa-hamada-3494b6245/)

</div>

---

<div align="center">

**Fobish Cosmetics — Bringing Beauty & Technology Together.**

</div>

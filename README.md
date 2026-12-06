<div align="center">

# Nexora

### A Full-Stack E-Commerce Experience

A responsive Persian online store built with React, TypeScript, Redux Toolkit, TanStack Query, Node.js, Express, and MongoDB.

[GitHub Repository](https://github.com/massomeh-sh/nexora) · Live demo: https://nexora-q4yu-chi.vercel.app/

</div>

---

## Overview

**Nexora** is a full-stack e-commerce application designed to demonstrate the development of a modern online shopping experience, from product discovery to order placement and account management.

The project includes a React + TypeScript frontend and a separate REST API built with Node.js, Express, and MongoDB. It supports both authenticated customers and guest shopping flows, with dedicated experiences for browsing products, managing a cart and wishlist, comparing products, checking out, and reviewing order history.

The interface is designed for Persian content and right-to-left (RTL) layouts, with responsive desktop and mobile experiences.

> This is a portfolio and learning project. Payment method selection and order creation are implemented, but a live payment-provider transaction flow should not be assumed to be available.

## Demo

|                        |                                       |
| ---------------------- | ------------------------------------- |
| **Live application**   | Add your deployed Vercel URL          |
| **Repository**         | https://github.com/massomeh-sh/nexora |
| **Demo account email** | `thisisnexorastore@gmail.com`         |
| **Demo password**      | Massomeh8!                            |

The demo account is provided only for reviewing the application. Please do not change account details, modify or delete data, submit test orders that affect other users, or use the account for any unlawful or unauthorized activity.

## Features

### Shopping and Product Discovery

- Product catalog with category-based browsing.
- Product detail pages with descriptions, images, pricing, stock information, ratings, reviews, and available variants.
- Product search with desktop and mobile search experiences.
- Search suggestions and popular search terms.
- Product filtering, including category, price range, rating, and other available query parameters.
- Sorting and paginated product listings.
- Dedicated deals and amazing-offers sections.
- Product image galleries and quick-view modal.
- Recently viewed products for signed-in users.
- Product comparison page with a side-by-side attribute table.
- Responsive product cards, loading skeletons, empty states, and not-found states.

### Cart, Wishlist, and Guest Shopping

- Add products to the cart and update item quantities.
- Remove individual cart items or clear the cart.
- Variant-aware cart items for products with selectable options.
- Cart subtotal, shipping cost, discount, and total calculations.
- Free-shipping threshold feedback.
- Wishlist management and wishlist sidebar.
- Guest cart and wishlist support.
- Merge guest cart and wishlist data into the customer account after authentication.
- Cart and wishlist confirmation dialogs and contextual feedback.

### Checkout and Orders

- Checkout form with customer and delivery information.
- Province and city selection using Iranian location data.
- Shipping-address details and order notes.
- Payment method selection (Zarinpal option and cash on delivery option).
- Server-side validation of checkout data.
- Server-side calculation of effective product prices and shipping costs.
- Order creation from the authenticated customer's cart.
- Order history with status-based tabs and search.
- Order detail pages.
- Order and individual-item cancellation endpoints.
- Product reviews and ratings associated with purchased order items.
- Order status and account activity summaries.

### Authentication and Account Management

- Customer registration and login.
- Email verification and verification-email resend flow.
- Password recovery and reset flow.
- Password change for authenticated users.
- Logout and account deletion.
- Profile information editing.
- Protected account and order routes.
- JWT-based authentication using an HTTP-only cookie.
- Role-aware authorization middleware in the backend.

### Address Management and Maps

- Add, edit, and delete saved addresses.
- Set and manage default addresses.
- Address forms with province and city selection.
- Map-based address selection using the Neshan Maps API.
- Reverse geocoding to resolve a map position into an address.
- Address search/geocoding through backend proxy endpoints.
- Store latitude and longitude with saved address information.

### Reviews and Community Interaction

- Submit product ratings and written reviews.
- Edit and delete a customer's own reviews.
- Review sorting.
- Review image upload support on order-item review endpoints.
- Like/dislike reactions on product reviews.
- Anonymous review option in the product review data model.
- Review and rating summaries on product pages.

### Responsive User Experience

- RTL-first Persian interface.
- Responsive navigation and mobile-only category route.
- Desktop and mobile search interfaces.
- Mobile bottom navigation.
- Responsive modal and bottom-sheet patterns.
- Sticky and contextual interface elements.
- Loading indicators, page-level loaders, skeletons, empty states, and error pages.
- Toast notifications and animated interactions.

## Technology Stack

### Frontend

| Technology                  | Purpose                                                                  |
| --------------------------- | ------------------------------------------------------------------------ |
| React 19                    | Component-based user interface                                           |
| TypeScript 6                | Static typing and safer application code                                 |
| Vite                        | Development server and production build                                  |
| React Router 7              | Client-side routing, nested layouts, route loaders, and error boundaries |
| Redux Toolkit               | Global client state and feature slices                                   |
| React Redux                 | Connecting React components to the Redux store                           |
| TanStack React Query 5      | Server-state fetching, caching, mutations, and query invalidation        |
| Tailwind CSS 4              | Utility-first styling and responsive layouts                             |
| React Hook Form             | Form state and submission handling                                       |
| Zod                         | Runtime schema validation                                                |
| `@hookform/resolvers`       | Integrating Zod schemas with React Hook Form                             |
| Motion                      | UI animations and transitions                                            |
| Sonner                      | Toast notifications                                                      |
| NProgress                   | Navigation/loading progress feedback                                     |
| React Icons                 | Iconography                                                              |
| `react-responsive`          | Responsive behavior based on media queries                               |
| `vite-plugin-svgr`          | Importing SVG assets as React components                                 |
| `clsx` and `tailwind-merge` | Conditional and conflict-aware class composition                         |

### Backend

| Technology            | Purpose                                                  |
| --------------------- | -------------------------------------------------------- |
| Node.js               | JavaScript runtime                                       |
| Express 4             | REST API and middleware                                  |
| MongoDB               | Document database                                        |
| Mongoose 8            | Data modeling, schemas, validation, and database queries |
| JSON Web Token        | Authentication tokens                                    |
| bcryptjs              | Password hashing and verification                        |
| cookie-parser         | Reading authentication cookies                           |
| CORS                  | Configuring cross-origin API access                      |
| dotenv                | Environment configuration                                |
| Multer                | Multipart file uploads                                   |
| Resend                | Transactional email delivery                             |
| Morgan                | HTTP request logging in development                      |
| express-async-handler | Handling asynchronous controller errors                  |
| Nodemon               | Backend development workflow                             |

## Architecture and Engineering Practices

### Separation of Client State and Server State

Nexora uses different tools for different state responsibilities:

- **Redux Toolkit** manages client-side application state such as cart data, wishlist data, comparison items, user/session-related state, UI state, and address-form workflow state.
- **TanStack Query** manages remote data, including product data, profile information, cart and wishlist requests, orders, and mutations.
- Query keys are centralized to keep cache access and invalidation consistent.
- Mutations invalidate relevant queries so affected screens can refresh from the server.
- A shared `QueryClient` configures query caching and centralized query/mutation behavior.

### API Layer

- API requests are centralized through a reusable `apiFetch` helper.
- The API client uses a configurable base URL.
- Requests include credentials so the browser can send the authentication cookie.
- API failures are normalized through a custom `ApiError` class.
- API modules are separated by domain, including authentication, products, cart, categories, orders, profile, and wishlist.
- Shared TypeScript types describe request and response data.

### Routing and Data Loading

- Application routes are organized with React Router.
- Nested layouts are used for shared page structure.
- Route loaders fetch required data before rendering selected routes.
- Protected account pages use authentication-aware loading and route handling.
- A mobile-only route wrapper restricts selected experiences to mobile layouts.
- Route-level error elements and a dedicated not-found page provide error handling.
- A page loader is configured as a hydration fallback.

### Forms and Validation

- React Hook Form manages form values, submission, and field errors.
- Zod schemas define validation rules.
- The Zod resolver connects schemas to React Hook Form.
- Reusable form components keep input behavior and visual patterns consistent.
- Backend validation independently checks important data, especially checkout and address information.

### Authentication and Security

- Passwords are hashed with bcrypt before storage.
- JWT authentication is stored in an HTTP-only cookie rather than exposed to application JavaScript.
- Cookie settings vary between development and production.
- Protected routes use authentication middleware.
- Role-checking middleware is available for admin-restricted operations.
- Email verification and password-reset tokens are generated using cryptographically secure random values; token hashes and expiration times are stored in the database.
- The backend uses environment variables for secrets and service credentials.

### Data Modeling

The backend uses Mongoose models for core domains, including:

- Users and saved addresses.
- Products, product variants, and reviews.
- Categories.
- Carts and cart items.
- Wishlists.
- Orders and order items.
- Order-number counters.

Product reviews include rating, comment, author, reactions, optional images, and order association. Product variants support separate color information, images, and stock values.

### Error Handling and Feedback

- Express error-handling middleware centralizes API error responses.
- The frontend API client converts unsuccessful HTTP responses into `ApiError` instances.
- TanStack Query's query cache supports centralized error notifications.
- Sonner provides user-facing success and error feedback.
- Dedicated error and not-found pages handle route failures.
- Loading states and skeletons help communicate asynchronous operations.

## Selected Technical Challenges

The following are examples of engineering problems addressed in the implementation:

1. **Supporting both guest and authenticated shopping:** cart and wishlist flows account for local guest data as well as server-backed customer data, with merge operations when a guest signs in.
2. **Keeping server and client state in sync:** query invalidation is used after mutations that affect profile, cart, wishlist, and order-related data.
3. **Handling authentication across frontend and backend:** JWT cookies, credentialed API requests, protected endpoints, and account loaders work together.
4. **Building responsive interaction patterns:** desktop modal and mobile bottom-sheet experiences are supported through reusable UI components and responsive behavior.
5. **Managing address selection:** address forms combine Iranian province/city data with map selection and geocoding support.
6. **Validating checkout on both sides:** the frontend provides form-level feedback while the backend validates submitted delivery and payment-method data and calculates order pricing.
7. **Handling product variants and stock:** cart and order data can retain selected variant information, and backend cart logic checks available stock.
8. **Maintaining consistent navigation feedback:** loading indicators, skeletons, route error boundaries, and toast messages cover different asynchronous states.

## Project Structure

```text
nexora/
├── src/
│   ├── api/              # API functions, API client, query keys
│   ├── assets/           # Images, icons, and visual assets
│   ├── components/       # Feature and layout components
│   ├── constants/        # Navigation, categories, options, and config
│   ├── hooks/            # Reusable application hooks
│   ├── loaders/          # React Router data loaders
│   ├── pages/            # Route-level pages
│   ├── routes/           # Route wrappers and routing utilities
│   ├── schema/           # Zod validation schemas
│   ├── skeleton/         # Loading skeleton components
│   ├── store/            # Redux slices and store configuration
│   ├── types/            # Shared TypeScript types
│   ├── UI/               # Reusable UI primitives
│   └── utils/            # Formatting and helper functions
├── nexora-backend/
│   ├── src/
│   │   ├── config/       # Database configuration
│   │   ├── controllers/  # Request handlers
│   │   ├── middleware/   # Authentication, uploads, and errors
│   │   ├── models/       # Mongoose models
│   │   ├── routes/       # REST API routes
│   │   ├── seed/         # Sample data and database seeding
│   │   └── utils/        # Email, token, pricing, and geocoding helpers
│   ├── uploads/          # Uploaded product/review media
│   └── server.js         # Express application entry point
├── public/
├── package.json
├── vite.config.ts
└── vercel.json
```

## Getting Started

### Prerequisites

- Node.js (18 or newer recommended for the backend; use a version compatible with the installed Vite release for frontend development).
- npm.
- MongoDB instance (local MongoDB or MongoDB Atlas).
- Neshan API credentials for map/geocoding functionality.
- Resend API credentials and a verified sender configuration for email delivery.

### 1. Clone the Repository

```bash
git clone https://github.com/massomeh-sh/nexora.git
cd nexora
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure Frontend Environment Variables

Create `.env.development` and `.env.production` in the project root as needed:

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_NESHAN_WEB_KEY=your_neshan_web_key
```

For production, set `VITE_API_BASE_URL` to the deployed backend URL and provide the appropriate Neshan web key.

### 4. Configure the Backend

```bash
cd nexora-backend
npm install
```

Create a `.env` file in `nexora-backend/`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
RESEND_API_KEY=your_resend_api_key
RESEND_FROM=Nexora <your-verified-sender@example.com>
NESHAN_SERVICE_KEY=your_neshan_service_key
```

Use the database variable expected by the database configuration in your deployment. The codebase contains references to both `MONGODB_URI` and `MONGO_URI`; keep the configured variable consistent with the active database connection implementation.

Never commit real secrets, private API keys, database credentials, or production environment files.

### 5. Seed Sample Data (Optional)

The backend includes a seed script for populating the database with sample products and categories.

```bash
npm run seed
```

To remove seeded data:

```bash
npm run seed:destroy
```

Review the seed script before running it against any database containing data you want to keep.

### 6. Start the Backend

```bash
npm run dev
```

The backend defaults to:

```text
http://localhost:5000
```

### 7. Start the Frontend

Open a second terminal in the project root:

```bash
npm run dev
```

Vite will print the local development URL (typically `http://localhost:5173`).

## Available Scripts

### Frontend

| Command           | Description                                                  |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Start the Vite development server                            |
| `npm run build`   | Run TypeScript project builds and create a production bundle |
| `npm run preview` | Preview the production build locally                         |
| `npm run lint`    | Run ESLint                                                   |

### Backend

| Command                | Description                           |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Start the Express server with Nodemon |
| `npm start`            | Start the Express server              |
| `npm run seed`         | Seed the database with sample data    |
| `npm run seed:destroy` | Remove seeded data                    |

## API Overview

The backend exposes REST endpoints grouped by domain:

| Base path         | Responsibility                                                                               |
| ----------------- | -------------------------------------------------------------------------------------------- |
| `/api/auth`       | Registration, login, logout, email verification, and password recovery                       |
| `/api/users`      | Profile, account summary, addresses, orders, reviews, wishlist, and recently viewed products |
| `/api/products`   | Product catalog, product details, deals, reviews, and review reactions                       |
| `/api/categories` | Product categories                                                                           |
| `/api/cart`       | Cart retrieval, updates, removal, clearing, and guest-cart merge                             |
| `/api/wishlist`   | Wishlist retrieval, updates, clearing, and guest-wishlist merge                              |
| `/api/orders`     | Order creation, order details, cancellation, ratings, and order-item reviews                 |
| `/api/geo`        | Address search and reverse geocoding through Neshan                                          |
| `/api/upload`     | Media upload                                                                                 |

For exact request payloads, authorization requirements, and response structures, refer to the route and controller files in `nexora-backend/src/`.

## Deployment Notes

- The frontend includes a Vercel rewrite configuration so client-side routes can resolve to the application entry point.
- Configure the production API base URL in the frontend deployment environment.
- Deploy the Express backend separately and connect it to a hosted MongoDB database.
- Configure CORS to allow the deployed frontend origin and credentials.
- Because authentication uses cookies, frontend and backend domains, HTTPS, `SameSite`, and `Secure` settings must be configured consistently.
- Configure `CLIENT_URL`, email delivery credentials, database credentials, JWT secrets, and Neshan service credentials in the backend hosting environment.
- Persistent media storage should be considered for production deployments; local server uploads may not be durable on ephemeral hosting platforms.

## Skills Demonstrated

This project demonstrates practical experience with:

- Building component-driven interfaces with React.
- Writing typed React applications with TypeScript.
- Designing reusable components and custom hooks.
- Structuring a multi-page application with nested routes and route loaders.
- Managing client state with Redux Toolkit.
- Managing server state, caching, mutations, and invalidation with TanStack Query.
- Building and validating forms with React Hook Form and Zod.
- Designing responsive layouts with Tailwind CSS.
- Implementing RTL interfaces and Persian-language user experiences.
- Integrating a frontend with a REST API.
- Designing API clients and handling request errors.
- Implementing JWT authentication with HTTP-only cookies.
- Building Express middleware and REST endpoints.
- Modeling application data with MongoDB and Mongoose.
- Handling file uploads and transactional email workflows.
- Implementing guest-to-user cart and wishlist migration.
- Working with map, geocoding, and reverse-geocoding APIs.
- Handling loading, empty, success, and error states.
- Configuring environment-based development and production builds.

## Future Improvements

Potential next steps for the project include:

- Integrating and verifying a complete payment-provider callback flow.
- Adding automated frontend and backend tests.
- Introducing API documentation with OpenAPI/Swagger.
- Moving uploaded media to persistent object storage or a dedicated media service.
- Adding CI checks for linting, type checking, and builds.
- Improving accessibility audits and keyboard navigation.
- Adding observability and structured production logging.

## Author

**Massomeh Sh.**

Frontend-focused developer interested in building responsive, maintainable, and user-centered web applications.

- GitHub: [@massomeh-sh](https://github.com/massomeh-sh)
- Project: [Nexora](https://github.com/massomeh-sh/nexora)

---

<div align="center">

Built with care as a full-stack portfolio project.

</div>

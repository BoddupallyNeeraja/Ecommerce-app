# E-Commerce Web Application

Full-stack e-commerce application with React frontend and Spring Boot backend.

## Tech Stack

**Frontend:** React.js, Vite, React Router, Axios, Bootstrap, Context API  
**Backend:** Java 17, Spring Boot, Spring Security, JWT, Spring Data JPA, Hibernate, Maven  
**Database:** MySQL  
**Payment:** Razorpay (Test Mode)

## Project Structure

```
ecommerce-app/
├── backend/          # Spring Boot REST API
├── frontend/         # React Vite application
└── README.md
```

## Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+
- MySQL 8.0+
- Razorpay Test Account (https://dashboard.razorpay.com)

## Database Setup

1. Start MySQL server
2. Update credentials in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```
3. Database `ecommerce_db` is auto-created on first run
4. Optional: Run `backend/src/main/resources/schema.sql` manually

## Backend Setup

```bash
cd ecommerce-app/backend
mvn clean install
mvn spring-boot:run
```

API runs at: `http://localhost:8080`

### Default Admin Account
- Email: `admin@ecommerce.com`
- Password: `admin123`

## Frontend Setup

```bash
cd ecommerce-app/frontend
npm install
npm run dev
```

App runs at: `http://localhost:5173`

## Razorpay Configuration

1. Get Test API keys from Razorpay Dashboard
2. Update `backend/src/main/resources/application.properties`:
   ```properties
   razorpay.key.id=rzp_test_your_key_id
   razorpay.key.secret=your_razorpay_test_secret
   ```

## Features

- User registration & login with JWT
- Role-based access (USER / ADMIN)
- Product CRUD with search & filter
- Category CRUD
- Shopping cart
- Wishlist
- Order management
- Razorpay payment integration
- Product reviews & ratings
- User dashboard
- Admin dashboard with analytics

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/products | List/search products |
| GET | /api/categories | List categories |
| GET | /api/cart | Get user cart |
| POST | /api/cart/add | Add to cart |
| GET | /api/wishlist | Get wishlist |
| POST | /api/orders | Create order |
| POST | /api/payments/create/{orderId} | Create Razorpay order |
| POST | /api/payments/verify | Verify payment |
| GET | /api/admin/dashboard | Admin stats |

## License

MIT

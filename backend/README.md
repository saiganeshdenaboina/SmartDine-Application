# SmartDine Backend - Spring Boot REST API

A simple, beginner-friendly Spring Boot backend for a hotel/restaurant online ordering system.

## Quick Start

### Prerequisites
- JDK 17+
- MySQL Server
- Spring Tool Suite (STS) or Maven

### Setup Steps

1. **Create MySQL Database**
   ```sql
   CREATE DATABASE smartdine;
   ```

2. **Import in STS**
   - File → Import → Existing Maven Projects
   - Select the `backend` folder

3. **Update Database Credentials** (if needed)
   - Edit: `src/main/resources/application.properties`
   - Default: username=`root`, password=`root`

4. **Run Application**
   - Right-click project → Run As → Spring Boot App
   - Or run: `mvn spring-boot:run`

5. **Verify Backend**
   - Open: http://localhost:8080/api/foods
   - Should return: `[]`

## API Endpoints

### User & Authentication
- `POST /api/users/register` - Customer signup
- `POST /api/users/login` - Login

### Public Endpoints
- `GET /api/foods` - List menu items
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages

### Customer Endpoints
- `POST /api/orders` - Place order
- `GET /api/orders/user/{userId}` - View own orders

### Admin Endpoints (requires role="ADMIN")
- `GET /api/admin/dashboard` - Sales dashboard with stats
- `POST /api/admin/foods` - Add food item
- `GET /api/admin/foods` - List all foods
- `DELETE /api/admin/foods/{id}` - Remove food
- `GET /api/admin/orders` - View all customer orders

## Project Structure

```
backend/
├── pom.xml
├── src/main/
│   ├── java/com/smartdine/
│   │   ├── SmartDineApplication.java      (Entry point)
│   │   ├── controller/                    (REST endpoints)
│   │   │   ├── UserController.java        (Auth endpoints)
│   │   │   ├── FoodController.java        (Menu)
│   │   │   ├── OrderController.java       (Customer orders)
│   │   │   ├── ContactController.java     (Contact form)
│   │   │   ├── AdminFoodController.java   (Admin food mgmt)
│   │   │   ├── AdminOrderController.java  (Admin view orders)
│   │   │   └── AdminDashboardController.java (Admin stats)
│   │   ├── service/                       (Business logic)
│   │   ├── repository/                    (Database access - JPA)
│   │   └── entity/                        (Data models)
│   └── resources/
│       └── application.properties         (Configuration)
├── README.md
└── STS_SETUP_GUIDE.md                     (Detailed setup instructions)
```

## Database Schema

### users
- id (Long, PK), name, email (unique), password, role

### food_items
- id (Long, PK), name, price, category, available (boolean)

### orders
- id (Long, PK), userId, totalAmount, status, orderDate

### contact_messages
- id (Long, PK), name, email, message (TEXT)

## Features

✅ User authentication (signup/login with role-based access)  
✅ ADMIN and CUSTOMER roles  
✅ Food menu CRUD (admin only)  
✅ Order placement and retrieval  
✅ Contact form submissions  
✅ Admin dashboard with sales stats  
✅ Simple & interview-friendly code  
✅ No Spring Security (easy to understand)  
✅ CORS enabled for frontend  
✅ Auto-create database tables  

## Configuration

Edit `src/main/resources/application.properties`:

```properties
# MySQL Connection (update password if needed)
spring.datasource.url=jdbc:mysql://localhost:3306/smartdine?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=root

# Auto-create/update tables
spring.jpa.hibernate.ddl-auto=update

# Show SQL queries in console
spring.jpa.show-sql=true

# Database dialect
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect

# Server port
server.port=8080
```

## How to Add Admin User

After first run, insert admin manually via MySQL:

```sql
INSERT INTO users (name, email, password, role) VALUES 
('Admin', 'admin@smartdine.com', 'admin123', 'ADMIN');
```

Then login with these credentials to access `/api/admin/*` endpoints.

## For Complete Setup & Troubleshooting Guide

👉 **See: STS_SETUP_GUIDE.md**

## Tech Stack

- **Framework:** Spring Boot 3.1.4
- **Java Version:** 17
- **Database:** MySQL 5.7 or 8.0
- **ORM:** Spring Data JPA + Hibernate
- **Dependency Injection:** Spring Core
- **Build Tool:** Maven
- **Annotations:** Lombok (@Data, @NoArgsConstructor, @AllArgsConstructor)
- **IDE:** Spring Tool Suite (STS) 4.18+

## Important Notes

- ⚠️ **No password hashing** - Uses plain text comparison (fine for learning, use bcrypt in production)
- ⚠️ **No JWT tokens** - Frontend stores user object in localStorage
- ✅ **CORS enabled** - Allows requests from localhost:3000 & localhost:5173
- ✅ **Tables auto-create** - First run automatically creates all tables
- ✅ **Dev tools enabled** - Changes auto-reload during development

## Frontend Connection

The React frontend should connect to:
```
http://localhost:8080
```

Endpoints called from frontend:
- `/api/users/register` - Signup
- `/api/users/login` - Login
- `/api/foods` - Get menu
- `/api/orders` - Place order
- `/api/orders/user/{userId}` - Get user orders
- `/api/contact` - Submit contact
- `/api/admin/*` - Admin operations

---

**Status: ✅ Complete and Ready for STS**

For detailed setup instructions including troubleshooting, see STS_SETUP_GUIDE.md

```bash
mvn spring-boot:run
```

APIs:
- POST `/api/contact`  — submit a contact message (JSON body with `name`, `email`, `message`).
- GET  `/api/contact`  — retrieve all messages.

Other APIs:
- POST `/api/users/register` — register user (JSON `name`,`email`,`password`).
- POST `/api/users/login` — login user (JSON `email`,`password`).
- GET `/api/foods` — list menu items.
- POST `/api/cart/add` — add item to cart (JSON `userId`,`foodItemId`,`quantity`).
- GET `/api/cart/{userId}` — get cart by user.
- DELETE `/api/cart/remove/{cartItemId}` — remove cart item.
- POST `/api/orders/place` — place order (JSON `userId`,`totalAmount`,`status` optional).
- GET `/api/orders/{userId}` — get orders by user.

Notes:
- Uses Lombok for concise entities. Enable Lombok support in your IDE.
- No authentication applied — keep for simple demos or add auth later.

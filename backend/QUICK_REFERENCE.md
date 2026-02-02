# SmartDine Backend - Quick Reference Card

## 🚀 Quick Start (5 Minutes)

```bash
# Step 1: Create Database
mysql -u root -p
> CREATE DATABASE smartdine;
> exit

# Step 2: Import in STS
# File → Import → Existing Maven Projects → Select /backend folder

# Step 3: Run
# Right-click project → Run As → Spring Boot App

# Step 4: Verify
# Open browser: http://localhost:8080/api/foods
# Expected: []
```

---

## 📋 API Reference

| Method | Endpoint | Body | Role | Returns |
|--------|----------|------|------|---------|
| POST | `/api/users/register` | `{name, email, password}` | Public | `{id, name, email, role}` |
| POST | `/api/users/login` | `{email, password}` | Public | `{id, name, email, role}` |
| GET | `/api/foods` | - | Public | `[{id, name, price, category}]` |
| POST | `/api/orders` | `{userId, totalAmount}` | Public | `{id, userId, totalAmount}` |
| GET | `/api/orders/user/{id}` | - | Public | `[{id, userId, totalAmount}]` |
| POST | `/api/contact` | `{name, email, message}` | Public | `{id, name, email, message}` |
| POST | `/api/admin/foods` | `{name, price, category}` | ADMIN | `{id, name, price}` |
| DELETE | `/api/admin/foods/{id}` | - | ADMIN | `"Deleted"` |
| GET | `/api/admin/orders` | - | ADMIN | `[{id, userId, totalAmount}]` |
| GET | `/api/admin/dashboard` | - | ADMIN | `{totalSales, totalOrders, ...}` |

---

## 🗂️ File Structure at a Glance

```
SmartDineApplication.java         Main entry point
│
├─ UserController                 Handle signup/login
├─ FoodController                 Browse menu
├─ OrderController                Place orders
├─ ContactController              Contact form
├─ AdminFoodController            Manage food (ADMIN)
├─ AdminOrderController           View orders (ADMIN)
└─ AdminDashboardController       Stats (ADMIN)
   │
   ├─ UserService                 Auth logic
   ├─ FoodService                 Food logic
   ├─ OrderService                Order logic
   └─ ContactService              Contact logic
      │
      ├─ UserRepository           User DB
      ├─ FoodItemRepository       Food DB
      ├─ OrderRepository          Order DB
      └─ ContactMessageRepository Contact DB
         │
         ├─ User                  User model
         ├─ FoodItem              Food model
         ├─ Order                 Order model
         └─ ContactMessage        Contact model
```

---

## 🔐 Roles

```
┌─────────────────────────────────────────────────┐
│ Signup/Register                                  │
│ → User always gets role = "CUSTOMER"             │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ Admin Access (Manual Insert)                     │
│ INSERT INTO users (name, email, password, role) │
│ VALUES ('Admin', 'admin@test.com', 'pass', 'ADMIN');
└─────────────────────────────────────────────────┘

Access Control:
├─ if (role == "ADMIN") → ✅ Access admin endpoints
└─ else → ❌ 403 Forbidden
```

---

## 📊 Database Tables

### users
| Column | Type | Notes |
|--------|------|-------|
| id | Long (PK) | Auto-increment |
| name | String | Not null |
| email | String | Unique, not null |
| password | String | Not null (plain text) |
| role | String | CUSTOMER or ADMIN |

### food_items
| Column | Type | Notes |
|--------|------|-------|
| id | Long (PK) | Auto-increment |
| name | String | Not null |
| price | Double | Not null |
| category | String | Nullable |
| available | Boolean | Default: true |

### orders
| Column | Type | Notes |
|--------|------|-------|
| id | Long (PK) | Auto-increment |
| userId | Long | Not null |
| totalAmount | Double | Nullable |
| status | String | Nullable |
| orderDate | LocalDateTime | Nullable |

### contact_messages
| Column | Type | Notes |
|--------|------|-------|
| id | Long (PK) | Auto-increment |
| name | String | Not null |
| email | String | Not null |
| message | String (TEXT) | Not null |

---

## ⚙️ Configuration (application.properties)

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/smartdine?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=root

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update              # Auto-create tables
spring.jpa.show-sql=true                          # Log SQL
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect

# Server
server.port=8080
```

---

## 🛠️ Tech Stack

- Java 17
- Spring Boot 3.1.4
- Spring Data JPA
- MySQL 5.7+
- Lombok
- Maven
- STS IDE

---

## ✅ Checklist Before Running

- [ ] JDK 17+ installed
- [ ] MySQL running (`mysql --version` in terminal)
- [ ] Database created: `CREATE DATABASE smartdine;`
- [ ] Project imported in STS
- [ ] Maven dependencies downloaded
- [ ] No red errors in STS editor
- [ ] application.properties has correct DB credentials

---

## 🔗 Testing Endpoints (cURL Examples)

```bash
# Register user
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123"}'

# Login
curl -X POST http://localhost:8080/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123"}'

# Get menu
curl http://localhost:8080/api/foods

# Place order
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId":1,"totalAmount":250.50}'

# Admin dashboard (with role header)
curl -H "X-Role: ADMIN" http://localhost:8080/api/admin/dashboard
```

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| `Connection refused` | Start MySQL: `mysql.server start` |
| `Access denied for root` | Change password in application.properties |
| `Table not found` | Create database: `CREATE DATABASE smartdine;` |
| `Port 8080 in use` | Change port: `server.port=8081` in properties |
| `Maven errors` | Right-click project → Maven → Update Project |

---

## 📚 Documentation Files

1. **README.md** - Overview and features
2. **STS_SETUP_GUIDE.md** - Complete setup with screenshots
3. **BACKEND_SUMMARY.md** - Detailed architecture
4. **QUICK_REFERENCE.md** - This file

---

## 🎯 Common Tasks

### Add new admin user
```sql
INSERT INTO users (name, email, password, role) 
VALUES ('Admin', 'admin@smartdine.com', 'admin123', 'ADMIN');
```

### Add sample food items
```sql
INSERT INTO food_items (name, price, category, available)
VALUES 
('Biryani', 250.00, 'Rice', true),
('Butter Chicken', 300.00, 'Curry', true),
('Naan', 50.00, 'Bread', true);
```

### View all users
```sql
SELECT * FROM users;
```

### View all orders
```sql
SELECT * FROM orders;
```

---

## 💡 Important Notes

⚠️ **For Learning Only:**
- No password hashing (use bcrypt in production)
- No JWT authentication
- Plain text password comparison
- No advanced security features

✅ **Beginner Friendly:**
- Simple, readable code
- Standard Spring patterns
- Easy to explain in interviews
- Well-commented
- No complex frameworks

---

## 🌐 Frontend URLs

- **Development:** http://localhost:3000 or http://localhost:5173
- **Backend API:** http://localhost:8080
- Both must be running simultaneously

---

**Need help? See STS_SETUP_GUIDE.md for detailed troubleshooting**

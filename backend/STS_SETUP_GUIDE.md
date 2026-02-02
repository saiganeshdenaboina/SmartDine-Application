# SmartDine Spring Boot Backend - STS Setup & Run Guide

## ✅ Prerequisites

Before starting, ensure you have the following installed:

1. **JDK 17** or later
   - Download from: https://www.oracle.com/java/technologies/downloads/
   - Verify: Open CMD and run `java -version`

2. **Spring Tool Suite (STS)** - Latest version (4.18+)
   - Download from: https://spring.io/tools
   - Extract and launch

3. **MySQL Server** (5.7 or 8.0+)
   - Download from: https://www.mysql.com/downloads/
   - Verify: Open CMD and run `mysql --version`

4. **MySQL Workbench** (optional, for database management)

---

## 📋 Database Setup

### Step 1: Create Database

Open MySQL Command Line or MySQL Workbench and run:

```sql
CREATE DATABASE smartdine CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Step 2: Insert Admin User (Optional)

Once the application is running and creates tables, insert an admin user:

```sql
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@smartdine.com', 'admin123', 'ADMIN');
```

**Note:** The default password hashing is disabled for this beginner-friendly version. In production, always use bcrypt or similar.

---

## 🚀 Backend Setup & Run in STS

### Step 1: Import Project into STS

1. Open **Spring Tool Suite**
2. Go to **File → Import**
3. Select **Existing Maven Projects**
4. Click **Next**
5. Click **Browse** and navigate to: `c:/Users/saiga/OneDrive/Desktop/smart/backend`
6. Click **Finish**

STS will download all Maven dependencies automatically (this may take 2-3 minutes on first import).

### Step 2: Update application.properties

The file is already configured at:
`src/main/resources/application.properties`

Verify these settings match your environment:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/smartdine?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=root
spring.jpa.hibernate.ddl-auto=update
```

**If you changed your MySQL password**, update the `spring.datasource.password` value.

### Step 3: Run the Application

**Option A: Using STS Run Button**
1. Right-click the project name in Package Explorer
2. Select **Run As → Spring Boot App**
3. Wait for startup message: "Started SmartDineApplication in X.XXX seconds"

**Option B: Using Maven in Terminal**
1. Open Terminal in STS
2. Navigate to the project: `cd backend`
3. Run: `mvn spring-boot:run`

### Step 4: Verify Backend is Running

Open your browser and visit:
```
http://localhost:8080/api/foods
```

You should see an empty JSON array: `[]`

This confirms the backend is working!

---

## 🎯 API Endpoints Reference

### User Authentication
- **POST** `/api/users/register` - Sign up new customer
- **POST** `/api/users/login` - Login user

### Food Menu (Public)
- **GET** `/api/foods` - List all available food items

### Customer Orders
- **POST** `/api/orders` - Place new order
- **GET** `/api/orders/user/{userId}` - Get user's orders

### Contact Messages
- **POST** `/api/contact` - Submit contact message
- **GET** `/api/contact` - Get all messages (admin only)

### Admin Food Management
- **POST** `/api/admin/foods` - Add food item
- **GET** `/api/admin/foods` - List all foods
- **DELETE** `/api/admin/foods/{id}` - Delete food item

### Admin Dashboard
- **GET** `/api/admin/dashboard` - Get dashboard stats (total sales, orders, etc.)

### Admin Order Management
- **GET** `/api/admin/orders` - View all customer orders

---

## 🔐 Role-Based Access Control

### How Roles Work

1. **CUSTOMER Role**
   - Automatically assigned during signup
   - Can browse menu, place orders, submit contact
   - Cannot access `/api/admin/*` endpoints

2. **ADMIN Role**
   - Must be manually inserted in database
   - Can manage food items, view orders, see dashboard

### Example: Insert Admin User

```sql
INSERT INTO users (name, email, password, role) VALUES 
('John Admin', 'john@smartdine.com', 'pass123', 'ADMIN');
```

Then login with this account to access admin features.

---

## 📁 Project Structure

```
backend/
├── pom.xml                                (Maven configuration)
├── src/main/
│   ├── java/com/smartdine/
│   │   ├── SmartDineApplication.java     (Main entry point)
│   │   ├── controller/                   (REST endpoints)
│   │   │   ├── UserController.java
│   │   │   ├── FoodController.java
│   │   │   ├── OrderController.java
│   │   │   ├── ContactController.java
│   │   │   ├── AdminFoodController.java
│   │   │   ├── AdminOrderController.java
│   │   │   └── AdminDashboardController.java
│   │   ├── service/                      (Business logic)
│   │   │   ├── UserService.java
│   │   │   ├── FoodService.java
│   │   │   ├── OrderService.java
│   │   │   └── ContactService.java
│   │   ├── repository/                   (Database access)
│   │   │   ├── UserRepository.java
│   │   │   ├── FoodItemRepository.java
│   │   │   ├── OrderRepository.java
│   │   │   └── ContactMessageRepository.java
│   │   └── entity/                       (Data models)
│   │       ├── User.java
│   │       ├── FoodItem.java
│   │       ├── Order.java
│   │       └── ContactMessage.java
│   └── resources/
│       └── application.properties         (Configuration)
```

---

## 🐛 Common Issues & Fixes

### Issue 1: "Connection refused" to MySQL

**Cause:** MySQL server is not running.

**Fix:**
- **Windows:** Open Services (Ctrl+R → `services.msc`) and start MySQL service
- **Mac:** Run `brew services start mysql`
- **Linux:** Run `sudo systemctl start mysql`

### Issue 2: "Access denied for user 'root'@'localhost'"

**Cause:** Wrong MySQL password in `application.properties`.

**Fix:** Update `spring.datasource.password` to match your MySQL password.

### Issue 3: "Table not found" error

**Cause:** Database doesn't exist.

**Fix:** Create database:
```sql
CREATE DATABASE smartdine;
```

### Issue 4: Cannot import Maven project

**Cause:** Maven not configured in STS.

**Fix:**
1. In STS, go to **Window → Preferences → Maven → Installations**
2. Click **Add** and point to your Maven installation
3. Mark it as default

### Issue 5: Port 8080 already in use

**Cause:** Another application is using port 8080.

**Fix:** Change port in `application.properties`:
```properties
server.port=8081
```

---

## ✨ Beginner Tips

1. **Keep it simple:** No Spring Security or JWT - just simple password comparison
2. **Auto-restart in dev:** DevTools is enabled - changes save automatically
3. **Database auto-create:** Tables are created automatically on first run
4. **SQL logging:** Set `spring.jpa.show-sql=true` to see all SQL queries in console
5. **CORS enabled:** Frontend can call backend from any origin (ports 3000, 5173)

---

## 🔗 Frontend Integration

The React frontend expects the backend at:
```
http://localhost:8080
```

Make sure both are running:
- **Backend:** `http://localhost:8080`
- **Frontend:** `http://localhost:3000` or `http://localhost:5173`

---

## 📚 Technology Stack

- **Framework:** Spring Boot 3.1.4
- **Java Version:** 17
- **Database:** MySQL 5.7+
- **ORM:** Spring Data JPA
- **Build Tool:** Maven
- **Annotations:** Lombok (@Data, @NoArgsConstructor)
- **IDE:** Spring Tool Suite (STS)

---

## ✅ Verification Checklist

- [ ] JDK 17 installed
- [ ] MySQL running
- [ ] Database `smartdine` created
- [ ] Project imported in STS
- [ ] No build errors
- [ ] Application starts without errors
- [ ] `http://localhost:8080/api/foods` returns `[]`
- [ ] Frontend connects successfully

---

## 🎓 Learning Resources

- **Spring Boot Docs:** https://spring.io/projects/spring-boot
- **JPA/Hibernate:** https://spring.io/projects/spring-data-jpa
- **Maven Guide:** https://maven.apache.org/guides/
- **MySQL Docs:** https://dev.mysql.com/doc/

---

## 📞 Quick Help

If the app doesn't start, check:
1. **Console output** for error messages
2. **MySQL is running:** `mysql -u root -p`
3. **Port 8080 is free:** `netstat -ano | findstr :8080`
4. **application.properties** has correct DB credentials

---

**Happy coding! 🚀**

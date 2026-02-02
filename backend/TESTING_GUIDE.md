# SmartDine Backend - Testing Guide

## 🧪 How to Test the Backend

This guide shows how to test all API endpoints using Postman or similar tools.

---

## 📥 Import into Postman (Optional)

1. Download [Postman](https://www.postman.com/downloads/)
2. Create a new collection called "SmartDine"
3. Follow the examples below to create requests

---

## ✅ Test Sequence (Step-by-Step)

### 1️⃣ Test User Registration

**POST** `http://localhost:8080/api/users/register`

Headers:
```
Content-Type: application/json
```

Body (JSON):
```json
{
  "name": "John Customer",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (201 Created):**
```json
{
  "id": 1,
  "name": "John Customer",
  "email": "john@example.com",
  "password": "password123",
  "role": "CUSTOMER"
}
```

**✅ Success Indicator:** Role is "CUSTOMER" (not ADMIN)

---

### 2️⃣ Test User Login

**POST** `http://localhost:8080/api/users/login`

Headers:
```
Content-Type: application/json
```

Body (JSON):
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (200 OK):**
```json
{
  "id": 1,
  "name": "John Customer",
  "email": "john@example.com",
  "password": "password123",
  "role": "CUSTOMER"
}
```

**Test Case 2: Wrong Password**

Body:
```json
{
  "email": "john@example.com",
  "password": "wrongpassword"
}
```

**Expected Response (401 Unauthorized):**
```
Invalid credentials
```

---

### 3️⃣ Test Get Food Menu

**GET** `http://localhost:8080/api/foods`

No headers needed, no body.

**Expected Response (200 OK):**
```json
[]
```

(Empty array because we haven't added food items yet)

---

### 4️⃣ Add Food Item (Admin)

First, insert an admin user in MySQL:

```sql
INSERT INTO users (name, email, password, role) 
VALUES ('Admin User', 'admin@smartdine.com', 'admin123', 'ADMIN');
```

Then test:

**POST** `http://localhost:8080/api/admin/foods`

Headers:
```
Content-Type: application/json
X-Role: ADMIN
```

Body (JSON):
```json
{
  "name": "Butter Chicken",
  "price": 300.00,
  "category": "Curry",
  "available": true
}
```

**Expected Response (201 Created):**
```json
{
  "id": 1,
  "name": "Butter Chicken",
  "price": 300.0,
  "category": "Curry",
  "available": true
}
```

**Test Case 2: Non-Admin Access (should fail)**

Headers (remove X-Role or set to CUSTOMER):
```
Content-Type: application/json
X-Role: CUSTOMER
```

**Expected Response (403 Forbidden):**
```
Access Denied
```

---

### 5️⃣ Get Food Menu (After Adding Items)

**GET** `http://localhost:8080/api/foods`

**Expected Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Butter Chicken",
    "price": 300.0,
    "category": "Curry",
    "available": true
  }
]
```

---

### 6️⃣ Place Order (Customer)

**POST** `http://localhost:8080/api/orders`

Headers:
```
Content-Type: application/json
```

Body (JSON):
```json
{
  "userId": 1,
  "totalAmount": 550.50
}
```

**Expected Response (201 Created):**
```json
{
  "id": 1,
  "userId": 1,
  "totalAmount": 550.5,
  "status": "PLACED",
  "orderDate": "2024-01-15T10:30:45"
}
```

**Note:** orderDate and status are auto-set by backend

---

### 7️⃣ Get User Orders

**GET** `http://localhost:8080/api/orders/user/1`

**Expected Response (200 OK):**
```json
[
  {
    "id": 1,
    "userId": 1,
    "totalAmount": 550.5,
    "status": "PLACED",
    "orderDate": "2024-01-15T10:30:45"
  }
]
```

---

### 8️⃣ Submit Contact Message

**POST** `http://localhost:8080/api/contact`

Headers:
```
Content-Type: application/json
```

Body (JSON):
```json
{
  "name": "John Smith",
  "email": "john@example.com",
  "message": "I have a question about your delivery times"
}
```

**Expected Response (201 Created):**
```json
{
  "id": 1,
  "name": "John Smith",
  "email": "john@example.com",
  "message": "I have a question about your delivery times"
}
```

---

### 9️⃣ Get All Contact Messages (Admin)

**GET** `http://localhost:8080/api/contact`

Headers:
```
X-Role: ADMIN
```

**Expected Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "John Smith",
    "email": "john@example.com",
    "message": "I have a question about your delivery times"
  }
]
```

---

### 🔟 Admin Dashboard

**GET** `http://localhost:8080/api/admin/dashboard`

Headers:
```
X-Role: ADMIN
```

**Expected Response (200 OK):**
```json
{
  "totalSales": 550.5,
  "totalOrders": 1,
  "totalFoodItems": 1,
  "todayOrders": 1,
  "todaySales": 550.5
}
```

---

### 1️⃣1️⃣ Delete Food Item (Admin)

**DELETE** `http://localhost:8080/api/admin/foods/1`

Headers:
```
X-Role: ADMIN
```

No body needed.

**Expected Response (200 OK):**
```
Deleted
```

---

### 1️⃣2️⃣ View All Orders (Admin)

**GET** `http://localhost:8080/api/admin/orders`

Headers:
```
X-Role: ADMIN
```

**Expected Response (200 OK):**
```json
[
  {
    "id": 1,
    "userId": 1,
    "totalAmount": 550.5,
    "status": "PLACED",
    "orderDate": "2024-01-15T10:30:45"
  }
]
```

---

## 🎯 Test Complete Flow

Here's a realistic test sequence:

```
1. Register as customer (john@example.com)
   → Should get role="CUSTOMER"

2. Login with same credentials
   → Should return user object

3. Get food menu
   → Should return empty array

4. Register another customer (admin@smartdine.com)
   → Should get role="CUSTOMER" again

5. Manually insert admin in MySQL
   → INSERT INTO users ... role='ADMIN'

6. Add food as admin
   → Should succeed with X-Role: ADMIN
   → Should fail without admin role

7. Get menu again
   → Should show the added food item

8. Place order as customer
   → Should auto-set status and date

9. Get user orders
   → Should show the placed order

10. View dashboard as admin
    → Should show statistics

11. Delete food as admin
    → Should remove the food item
```

---

## 📊 Expected HTTP Status Codes

| Status | Meaning | When |
|--------|---------|------|
| 200 | OK | Successful GET request |
| 201 | Created | POST successful (user/food/order created) |
| 400 | Bad Request | Invalid JSON or missing fields |
| 401 | Unauthorized | Wrong password in login |
| 403 | Forbidden | Admin endpoint accessed by non-admin |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Database or other server issue |

---

## 🔍 Debugging Tips

### Check Request Headers
```
Content-Type: application/json          (Always for JSON)
X-Role: ADMIN                           (For admin endpoints)
```

### Check Request Body
- Must be valid JSON
- Check spelling of field names
- Don't forget required fields

### Check Response
- Look at status code first
- Read the response message
- Check if data matches expected format

### Console Logging
In STS console, you'll see SQL queries:
```
Hibernate: insert into users (email,name,password,role) values (?,?,?,?)
```

---

## ✅ Postman Collection Template

```json
{
  "info": {
    "name": "SmartDine API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Register Customer",
      "request": {
        "method": "POST",
        "url": "http://localhost:8080/api/users/register",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "mode": "raw",
          "raw": "{\"name\":\"John\",\"email\":\"john@test.com\",\"password\":\"pass123\"}"
        }
      }
    },
    {
      "name": "Login",
      "request": {
        "method": "POST",
        "url": "http://localhost:8080/api/users/login",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "mode": "raw",
          "raw": "{\"email\":\"john@test.com\",\"password\":\"pass123\"}"
        }
      }
    }
  ]
}
```

---

## 🌐 Alternative Testing Tools

- **cURL** - Command line tool
- **REST Client** - VS Code extension
- **Insomnia** - Free Postman alternative
- **Thunder Client** - VS Code extension

---

## ⚠️ Common Test Mistakes

❌ **Don't do this:**
- Forget Content-Type header
- Test wrong URL
- Typo in email/password
- Test admin endpoint without X-Role header
- Send malformed JSON

✅ **Do this instead:**
- Double-check URLs
- Copy-paste credentials
- Set headers correctly
- Validate JSON format
- Start with register, then login

---

## 📝 Sample Test Responses

All test responses are shown above with actual JSON format and HTTP status codes.

---

## 🎓 What Each Test Verifies

| Test | Verifies |
|------|----------|
| Register | User creation, default CUSTOMER role |
| Login | Authentication works |
| Get Foods | Database access, CORS |
| Add Food | Admin role checking |
| Place Order | Order creation, auto-timestamp |
| Get Orders | User-specific filtering |
| Contact | Form submission |
| Dashboard | Complex aggregation query |

---

**Once all tests pass, your backend is working correctly! ✅**

Next, test frontend integration by running both together.

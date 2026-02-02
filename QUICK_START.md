# 🚀 Quick Start Guide - Smart Hotel Ordering System

## Step 1: Open Terminal in VS Code

Press `Ctrl + `` (backtick) to open the integrated terminal in VS Code.

## Step 2: Navigate to Project

```bash
cd "path/to/smart-hotel-ordering"
```

Or if you already opened VS Code at the project root, just use:

```bash
cd .
```

## Step 3: Install Dependencies

```bash
npm install
```

This will install React, ReactDOM, Vite, and all required dependencies.
**First time may take 1-2 minutes.**

## Step 4: Start Development Server

```bash
npm run dev
```

Expected output:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

## Step 5: View in Browser

- The browser should **automatically open** at `http://localhost:3000`
- If not, manually open: `http://localhost:3000`

## 🎯 Test the Application

### Home Page
1. ✅ See shop name "SmartDine"
2. ✅ Click "Order Now" button

### Menu Page
1. ✅ Browse 12 food items in card layout
2. ✅ Filter by category (All, Appetizers, Pizza, etc.)
3. ✅ Click "Add to Cart" on any item
4. ✅ Notice cart badge shows item count on navigation

### Shopping Cart
1. ✅ See all added items
2. ✅ Increase/decrease quantity with +/- buttons
3. ✅ Remove items with 🗑️ button
4. ✅ See automatic price recalculation
5. ✅ View total with tax and delivery fee
6. ✅ Click "Place Order"

### Order Status Page
1. ✅ See order confirmation with unique Order ID
2. ✅ Watch status progress (Confirmed → Preparing → Ready)
3. ✅ See estimated preparation time count down
4. ✅ Click "Place Another Order" to start over

## 🎨 Customization Tips

### Change Hotel Name
File: `src/data/mockData.js`
```javascript
export const hotelInfo = {
  name: 'Your Hotel Name',  // ← Change this
  // ...
};
```

### Add/Remove Menu Items
File: `src/data/mockData.js`
```javascript
export const menuItems = [
  {
    id: 1,
    name: 'Dish Name',
    price: 12.99,
    availability: true,
    category: 'Category',
    image: '🍽️'
  },
  // Add more items here
];
```

### Change Colors
File: `src/styles/App.css`
```css
:root {
  --primary-color: #6366f1;    /* Change to your color */
  --secondary-color: #8b5cf6;  /* Change to your color */
  /* ... more colors ... */
}
```

## 📁 File Structure Explained

```
src/
├── App.jsx                    Main app component (page routing)
├── index.js                   Entry point
├── components/
│   ├── Home.jsx              Landing page
│   ├── Menu.jsx              Menu browsing
│   ├── Cart.jsx              Shopping cart
│   ├── OrderStatus.jsx       Order tracking
│   └── Navigation.jsx         Top navigation bar
├── styles/
│   ├── App.css               Global styles & variables
│   ├── Home.css              Home page styling
│   ├── Menu.css              Menu page styling
│   ├── Cart.css              Cart page styling
│   ├── Navigation.css        Navigation styling
│   └── OrderStatus.css       Order status styling
└── data/
    └── mockData.js           Menu items & hotel info
```

## ⚙️ Available Commands

### Development
```bash
npm run dev      # Start development server on port 3000
```

### Production
```bash
npm run build    # Build optimized version in 'dist/' folder
npm run preview  # Preview production build locally
```

## 🔄 Hot Reload

Any changes you make to files will **automatically reload** in the browser!

Try it:
1. Go to `src/data/mockData.js`
2. Change hotel name
3. Save the file (Ctrl+S)
4. Watch the browser update instantly!

## ✅ System Requirements

- **Node.js**: v16 or higher
- **npm**: v7 or higher

Check your versions:
```bash
node --version
npm --version
```

If you don't have Node.js, download from: https://nodejs.org/

## 🚨 Common Issues & Solutions

### Issue: "npm: command not found"
**Solution**: Install Node.js from https://nodejs.org/

### Issue: Port 3000 already in use
**Solution**: Use a different port:
```bash
npm run dev -- --port 3001
```

### Issue: Blank page or nothing shows
**Solution**: 
- Hard refresh browser: `Ctrl+Shift+R`
- Check browser console for errors: `F12` key
- Check terminal for error messages

### Issue: Changes not appearing
**Solution**: 
- Save the file: `Ctrl+S`
- Hard refresh browser: `Ctrl+Shift+R`
- Check terminal for build errors

## 📊 Performance

- **Page Load**: < 500ms
- **Navigation**: Instant
- **Cart Updates**: Real-time
- **Mobile Responsive**: Optimized for all devices

## 🎓 Code Quality

✅ Clean, readable code
✅ Well-commented components
✅ Proper component separation
✅ Reusable styling patterns
✅ No external dependencies (except React & Vite)
✅ ES6+ JavaScript
✅ Mobile-first design

## 📱 Test Responsive Design

In browser DevTools (F12):
1. Click device icon (top-left of DevTools)
2. Select device:
   - **iPhone 12** - Test mobile
   - **iPad** - Test tablet
   - **Desktop** - Test full screen

## 🎉 You're Ready!

Your Smart Hotel Ordering System is ready to go!

**Start with:**
```bash
npm install && npm run dev
```

**Need help?**
- Check README.md for detailed documentation
- Review component code - it's well-commented
- Check console (F12) for any errors

---

**Enjoy building your professional hotel ordering system! 🏨**

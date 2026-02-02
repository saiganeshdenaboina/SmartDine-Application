# 🏨 SmartDine - Professional Online Ordering System

A premium, modern, and fully responsive hotel ordering system built with React.js. Professional UI designed for interviews and production use.

## ✨ Key Features

### 🎯 Complete Pages Implemented
1. **Premium Header/Navigation** - Sticky navbar with responsive design
2. **Home Page** - Hero section with animated features and CTAs
3. **Menu Page** - Dynamic food items with category filtering
4. **Shopping Cart** - Real-time price calculations
5. **Order Status** - Order tracking with animated progress
6. **Authentication** - Professional login and signup pages
7. **Orders History** - View past and current orders

### 🔐 User Authentication
- ✅ Login page with email/password validation
- ✅ Signup page with form validation
- ✅ User state management
- ✅ Personalized greeting on home page
- ✅ Logout functionality
- ✅ Demo credentials for testing

### 🎨 Professional UI Design
- Premium color scheme (Indigo & Violet)
- Smooth animations and transitions
- Rounded cards with subtle shadows
- Responsive grid layouts
- Mobile-first design approach
- Hover effects on all interactive elements
- Professional typography and spacing

### 📱 Fully Responsive
- Desktop: 1200px and above
- Tablet: 768px - 1199px
- Mobile: Below 768px
- Mobile hamburger menu in navigation
- Touch-friendly buttons and inputs

## 🗂️ Project Structure

```
smart/
├── index.html                 # HTML entry point
├── package.json              # Dependencies
├── vite.config.js           # Vite configuration
├── README.md                # Documentation
├── QUICK_START.md          # Quick start guide
│
├── src/
│   ├── App.jsx              # Main app (routing & state)
│   ├── index.jsx            # React entry point
│   │
│   ├── components/          # React components
│   │   ├── Header.jsx       # Premium navigation bar
│   │   ├── HomePage.jsx     # Hero landing page
│   │   ├── Menu.jsx         # Food menu
│   │   ├── Cart.jsx         # Shopping cart
│   │   ├── OrderStatus.jsx  # Order tracking
│   │   ├── LoginPage.jsx    # User login
│   │   ├── SignupPage.jsx   # User registration
│   │   └── OrdersPage.jsx   # Order history
│   │
│   ├── styles/              # CSS files
│   │   ├── App.css          # Global styles & variables
│   │   ├── Header.css       # Navigation styling
│   │   ├── Home.css         # Hero page styling
│   │   ├── Menu.css         # Menu cards styling
│   │   ├── Cart.css         # Cart page styling
│   │   ├── OrderStatus.css  # Order tracking styling
│   │   ├── Login.css        # Auth forms styling
│   │   ├── Signup.css       # Signup styling
│   │   └── OrdersPage.css   # Orders history styling
│   │
│   └── data/
│       └── mockData.js      # Mock menu items & hotel info
│
└── public/                  # Static assets
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- VS Code (recommended)

### Installation

```bash
# 1. Open terminal in project folder
cd path/to/smart

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# App opens automatically at http://localhost:3000
```

### Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build production version
npm run preview  # Preview production build
```

## 🎯 Component Guide

### Header Component
Premium sticky navigation with:
- Hotel logo and name
- Navigation links (Home, Menu, Cart, Orders)
- Login/Signup buttons (when not logged in)
- User profile and Logout (when logged in)
- Mobile hamburger menu

### HomePage Component
Professional landing page with:
- Hero section with headline and subheading
- Animated illustration (floating emoji)
- 4-column features grid
- Call-to-action section
- Personalized welcome for logged-in users

### Menu Component
Dynamic food catalog with:
- 12 food items from mock data
- Category filtering (All, Appetizers, Pizza, etc.)
- Item cards with price, availability, add to cart
- Responsive grid layout
- Real-time cart updates

### Cart Component
Shopping cart with:
- List of added items with quantities
- Increase/decrease quantity buttons
- Remove item functionality
- Dynamic price calculations
- Order summary (subtotal, tax, delivery)
- Place order button

### OrderStatus Component
Order tracking with:
- Order confirmation with unique ID
- Progress indicator (Confirmed → Preparing → Ready)
- Estimated preparation time countdown
- Full order summary
- Simulated status progression

### LoginPage Component
Professional login form with:
- Email and password inputs
- Form validation
- Error message display
- Loading state
- Link to signup
- Demo credentials display

### SignupPage Component
User registration form with:
- Name, email, password fields
- Password confirmation
- Full form validation
- Error handling
- Link to login

### OrdersPage Component
Order history view with:
- Cards for each order
- Order ID, date, status
- Items list for each order
- Total amount display
- Login prompt for non-logged-in users

## 🎨 Design System

### Color Palette
```css
Primary:        #6366f1  (Indigo)
Secondary:      #8b5cf6  (Violet)
Success:        #10b981  (Green)
Warning:        #f59e0b  (Amber)
Danger:         #ef4444  (Red)
Dark:           #1f2937  (Dark Gray)
Gray Medium:    #6b7280  (Medium Gray)
Gray Light:     #d1d5db  (Light Gray)
Light:          #f9fafb  (Off White)
White:          #ffffff  (White)
```

### Spacing
```css
xs: 0.25rem   (4px)
sm: 0.5rem    (8px)
md: 1rem      (16px)
lg: 1.5rem    (24px)
xl: 2rem      (32px)
2xl: 3rem     (48px)
```

### Border Radius
```css
sm: 0.375rem     (6px)
md: 0.5rem       (8px)
lg: 0.75rem      (12px)
xl: 1rem         (16px)
full: 9999px     (Fully rounded)
```

### Typography
- Font: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Sizes: 0.875rem to 3.5rem
- Weights: 300, 500, 600, 700, 800

## 🔐 Authentication

### User State
```jsx
{
  name: "John Doe",
  email: "john@example.com"
}
```

### Demo Credentials
- Email: demo@example.com
- Password: password123

### Features
- Email validation
- Password minimum 6 characters
- Name validation (minimum 2 characters)
- Confirm password matching
- Real-time error messages
- Successful authentication flow

## 📊 State Management

Simple React `useState` hooks:
```jsx
const [currentPage, setCurrentPage] = useState('home');
const [user, setUser] = useState(null);
const [cart, setCart] = useState([]);
```

## 🎯 Customization

### Change Hotel Name
**File**: `src/data/mockData.js`
```javascript
export const hotelInfo = {
  name: 'Your Hotel Name',
  tagline: 'Your tagline'
};
```

### Update Menu Items
**File**: `src/data/mockData.js`
```javascript
export const menuItems = [
  {
    id: 1,
    name: 'Dish Name',
    price: 12.99,
    availability: true,
    category: 'Category',
    image: '🍽️'
  }
];
```

### Change Primary Colors
**File**: `src/styles/App.css`
```css
:root {
  --primary-color: #6366f1;      /* Change this */
  --secondary-color: #8b5cf6;    /* Change this */
}
```

## 🐛 Troubleshooting

### Port 3000 in use
```bash
npm run dev -- --port 3001
```

### Dependencies issue
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Blank page or errors
- Check console: Press `F12`
- Hard refresh: `Ctrl+Shift+R`
- Check terminal for build errors

### Changes not showing
- Save file: `Ctrl+S`
- Hard refresh browser: `Ctrl+Shift+R`

## ⭐ Interview Highlights

This project demonstrates:
- ✅ Modern React patterns
- ✅ Clean component structure
- ✅ Professional UI/UX design
- ✅ Responsive design implementation
- ✅ Form validation and handling
- ✅ User authentication flow
- ✅ State management
- ✅ CSS Grid and Flexbox
- ✅ Smooth animations
- ✅ Production-ready code

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deployment Options
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: `gh-pages` branch
- **Any Static Host**: Upload `dist/` folder

## 📄 License

Free to use for personal and commercial projects.

## 🎓 What You'll Learn

- React functional components
- useState hook usage
- Props and component composition
- Event handling
- Form validation
- Responsive CSS design
- Mobile-first approach
- Professional UI patterns
- Authentication flow
- E-commerce features

## 💡 Code Quality

✅ Clean, readable code
✅ Well-commented components
✅ Consistent naming conventions
✅ Proper file organization
✅ Responsive CSS Grid/Flexbox
✅ Mobile-first design
✅ No complex patterns
✅ Beginner-friendly

## 🎉 Ready to Use

The system is production-ready and can be:
- Deployed to production immediately
- Extended with backend API
- Customized with your branding
- Modified to add more features

---

**Built with ❤️ for professional developers** 🚀

Start with: `npm install && npm run dev`

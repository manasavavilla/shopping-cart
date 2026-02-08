# Shopping Cart Frontend

React-based frontend for the shopping cart application with modern UI and responsive design.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open browser at `http://localhost:3000`

## Features

- **User Authentication**: Login and registration with form validation
- **Single Device Warning**: Alert when user tries to login from another device
- **Item Grid**: Responsive grid layout for product browsing
- **Add to Cart**: Click any item to add it to your cart
- **Toast Notifications**: Visual feedback for user actions
- **Cart Viewer**: Modal/alert showing cart items
- **Order History**: View all past orders
- **Checkout Flow**: Convert cart to order with confirmation

## Components

### Login.jsx
- User login and registration forms
- Handles single-device login restriction
- Displays error alerts for invalid credentials

### Navbar.jsx
- Navigation bar with user info
- Cart, Order History, Checkout, and Logout buttons
- Responsive design

### ItemList.jsx
- Grid display of all available items
- Add to cart functionality
- Loading states

### Toast.jsx
- Success notification component
- Auto-dismisses after 3 seconds
- Animated slide-up effect

### App.jsx
- Main application component
- Authentication state management
- API integration
- Cart and order operations

## Styling

The application uses Tailwind CSS for styling with:
- Responsive grid layouts
- Gradient backgrounds
- Hover effects and transitions
- Shadow and rounded corners
- Color-coded buttons

## API Integration

All API calls are centralized in `src/services/api.js`:

```javascript
import { loginUser, getItems, addToCart, createOrder } from './services/api';
```

### Authentication
- Token stored in localStorage
- Automatically attached to all API requests
- Removed on logout

## User Flow

1. **Landing Page**: Login/Register screen
2. **Login**: Enter credentials and click Login
3. **Items Page**: Browse available items
4. **Add to Cart**: Click item to add to cart (shows toast)
5. **View Cart**: Click Cart button to see items
6. **Checkout**: Click Checkout to place order
7. **Order History**: Click Order History to view past orders
8. **Logout**: Click Logout to end session

## Single Device Login

When a user attempts to login from a second device:
1. API returns 403 status code
2. Frontend displays alert: "You cannot login on another device."
3. User must logout from the first device before logging in again

## Customization

### Colors
Modify Tailwind colors in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',
      secondary: '#8B5CF6',
    },
  },
}
```

### API Base URL
Change in `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://your-api-url.com/api';
```

## Build for Production

```bash
npm run build
```

Output will be in the `dist` folder, ready for deployment.

## Environment Variables

Create a `.env` file if needed:
```env
VITE_API_URL=http://localhost:5000/api
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Development Tips

1. **Hot Reload**: Changes auto-refresh in development
2. **Console Errors**: Check browser console for API errors
3. **Network Tab**: Inspect API requests in DevTools
4. **React DevTools**: Install for component debugging

## Dependencies

- react: UI library
- react-dom: React rendering
- axios: HTTP client
- lucide-react: Icon library
- tailwindcss: Utility-first CSS framework
- vite: Build tool and dev server

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Port Already in Use
Change port in `vite.config.js`:
```javascript
server: {
  port: 3001
}
```

### API Connection Failed
Ensure backend is running on port 5000

### Token Issues
Clear localStorage and login again:
```javascript
localStorage.clear()
```

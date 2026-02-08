import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Navbar from './components/Navbar';
import ItemList from './components/ItemList';
import Toast from './components/Toast';
import { getCart, getOrders, createOrder, logoutUser } from './services/api';
import './index.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    const savedUsername = localStorage.getItem('username');
    
    if (token && savedUsername) {
      setIsLoggedIn(true);
      setUsername(savedUsername);
    }
  }, []);

  const handleLoginSuccess = () => {
    const savedUsername = localStorage.getItem('username');
    setUsername(savedUsername);
    setIsLoggedIn(true);
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (err) {
      console.error('Error during logout:', err);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      setIsLoggedIn(false);
      setUsername('');
    }
  };

  const handleViewCart = async () => {
    try {
      const response = await getCart();
      const cart = response.data;
      
      if (!cart || !cart.items || cart.items.length === 0) {
        window.alert('Your cart is empty!');
        return;
      }

      const cartInfo = cart.items.map(item => 
        `Item: ${item.item_id?.name || 'Unknown'} (ID: ${item.item_id?._id}) - Quantity: ${item.quantity}`
      ).join('\n');
      
      window.alert(`Cart ID: ${cart._id}\n\nItems:\n${cartInfo}`);
    } catch (err) {
      console.error('Error fetching cart:', err);
      window.alert('Error fetching cart data');
    }
  };

  const handleViewOrders = async () => {
    try {
      const response = await getOrders();
      const orders = response.data;
      
      if (!orders || orders.length === 0) {
        window.alert('No orders found!');
        return;
      }

      const orderInfo = orders.map(order => 
        `Order ID: ${order._id}\nDate: ${new Date(order.created_at).toLocaleDateString()}\nTotal: $${order.total_amount.toFixed(2)}\nItems: ${order.items.length}`
      ).join('\n\n');
      
      window.alert(`Your Orders:\n\n${orderInfo}`);
    } catch (err) {
      console.error('Error fetching orders:', err);
      window.alert('Error fetching order history');
    }
  };

  const handleCheckout = async () => {
    try {
      const cartResponse = await getCart();
      const cart = cartResponse.data;
      
      if (!cart || !cart.items || cart.items.length === 0) {
        window.alert('Your cart is empty! Add items before checking out.');
        return;
      }

      const response = await createOrder();
      showToast('Order successful!');
      
      // Show order details
      setTimeout(() => {
        window.alert(`Order placed successfully!\nOrder ID: ${response.data.order.id}\nTotal: $${response.data.order.total_amount.toFixed(2)}`);
      }, 500);
    } catch (err) {
      console.error('Error during checkout:', err);
      window.alert(err.response?.data?.error || 'Error placing order');
    }
  };

  const handleItemAdded = (itemName) => {
    showToast(`${itemName} added to cart!`);
  };

  const showToast = (message) => {
    setToast(message);
  };

  const closeToast = () => {
    setToast(null);
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar
        username={username}
        onCheckout={handleCheckout}
        onViewCart={handleViewCart}
        onViewOrders={handleViewOrders}
        onLogout={handleLogout}
      />
      
      <ItemList onItemAdded={handleItemAdded} />
      
      {toast && <Toast message={toast} onClose={closeToast} />}
    </div>
  );
}

export default App;

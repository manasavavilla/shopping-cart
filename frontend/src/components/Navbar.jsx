import React from 'react';
import { ShoppingCart, Package, History, LogOut } from 'lucide-react';

const Navbar = ({ username, onCheckout, onViewCart, onViewOrders, onLogout }) => {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart size={28} />
            <h1 className="text-2xl font-bold">Shopping Cart</h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm mr-4">Welcome, {username}!</span>
            
            <button
              onClick={onViewCart}
              className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 flex items-center gap-2 transition"
            >
              <Package size={18} />
              Cart
            </button>

            <button
              onClick={onViewOrders}
              className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 flex items-center gap-2 transition"
            >
              <History size={18} />
              Order History
            </button>

            <button
              onClick={onCheckout}
              className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 flex items-center gap-2 transition font-semibold"
            >
              <ShoppingCart size={18} />
              Checkout
            </button>

            <button
              onClick={onLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 flex items-center gap-2 transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

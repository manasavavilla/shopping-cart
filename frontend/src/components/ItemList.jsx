import React, { useState, useEffect } from 'react';
import { ShoppingBag, Plus } from 'lucide-react';
import { getItems, addToCart } from '../services/api';

const ItemList = ({ onItemAdded }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await getItems();
      setItems(response.data);
    } catch (err) {
      console.error('Error fetching items:', err);
      window.alert('Error loading items');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (itemId, itemName) => {
    try {
      await addToCart(itemId);
      onItemAdded(itemName);
    } catch (err) {
      console.error('Error adding to cart:', err);
      window.alert('Error adding item to cart');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600">Loading items...</div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
        <ShoppingBag size={64} className="mb-4" />
        <p className="text-xl">No items available</p>
        <p className="text-sm mt-2">Check back later for new products!</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Available Items</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
          >
            <div className="bg-gradient-to-br from-blue-400 to-purple-500 h-48 flex items-center justify-center">
              <ShoppingBag size={64} className="text-white" />
            </div>
            
            <div className="p-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h3>
              
              {item.description && (
                <p className="text-gray-600 text-sm mb-3">{item.description}</p>
              )}
              
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-green-600">
                  ${item.price.toFixed(2)}
                </span>
                
                <button
                  onClick={() => handleAddToCart(item._id, item.name)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center gap-2 transition"
                >
                  <Plus size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemList;

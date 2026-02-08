import React, { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';

const Toast = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 animate-slide-up z-50">
      <CheckCircle size={24} />
      <span className="font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 hover:bg-green-600 rounded p-1">
        <X size={18} />
      </button>
    </div>
  );
};

export default Toast;

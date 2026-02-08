import React, { useState } from 'react';
import { LogIn, UserPlus } from 'lucide-react';
import { loginUser, registerUser } from '../services/api';

const Login = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!username || !password) {
      window.alert('Please enter username and password');
      return;
    }

    setLoading(true);
    
    try {
      const response = await loginUser(username, password);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('username', username);
      onLoginSuccess();
    } catch (err) {
      if (err.response && err.response.status === 403) {
        // Single-device restriction
        window.alert('You cannot login on another device.');
      } else {
        window.alert('Invalid username/password');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!username || !password) {
      window.alert('Please enter username and password');
      return;
    }

    if (password.length < 6) {
      window.alert('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    
    try {
      await registerUser(username, password);
      window.alert('Registration successful! Please login.');
      setIsRegistering(false);
      setPassword('');
    } catch (err) {
      window.alert(err.response?.data?.error || 'Error during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-96">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {isRegistering ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-gray-600">
            {isRegistering ? 'Sign up to start shopping' : 'Login to continue shopping'}
          </p>
        </div>

        <form onSubmit={isRegistering ? handleRegister : handleLogin}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your username"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center gap-2 disabled:bg-gray-400"
          >
            {loading ? (
              'Please wait...'
            ) : isRegistering ? (
              <>
                <UserPlus size={20} />
                Register
              </>
            ) : (
              <>
                <LogIn size={20} />
                Login
              </>
            )}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => {
              setIsRegistering(!isRegistering);
              setPassword('');
            }}
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            {isRegistering 
              ? 'Already have an account? Login' 
              : "Don't have an account? Register"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;

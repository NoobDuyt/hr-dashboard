// src/pages/login.jsx

import React, { useState } from 'react';
// import { useAuth } from '../context/AuthContext'; dùng điều hướng, sau này fix thì dùng
// import { useNavigate } from 'react-router-dom'; // Không cần ở đây nữa

// Icon component (giữ nguyên)
const LockIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className="h-6 w-6" 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    strokeWidth={2}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
    />
  </svg>
);

// Component LoginPage 
const LoginPage = () => {
  const [username, setUsername] = useState('ceo'); // Giữ lại state username
  const [password, setPassword] = useState('1234'); // Sửa password thành '1234' để khớp với AuthContext
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  //const { login } = useAuth(); // Lấy hàm login từ context

  // xử lý login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Gọi hàm login từ AuthContext
      const success = await login(username, password);

      if (!success) {
        setError('Tên đăng nhập hoặc mật khẩu không đúng!');
      }
      // Nếu thành công, AuthContext sẽ tự động chuyển hướng
    } catch (err) {
      setError('Đã xảy ra lỗi. Vui lòng thử lại.');
      console.error("Login error:", err);
    } finally {
      setIsLoading(false); // Luôn tắt loading sau khi xử lý xong
    }
  };
  


  
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 rounded-lg shadow-xl">
        
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <span className="p-3 bg-blue-600 rounded-full">
              <LockIcon />
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white">
            HR & Payroll Dashboard
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Login to enter the system
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit}> {/* Đảm bảo gọi đúng hàm handleSubmit */}
          {/* Thông báo lỗi */}
          {error && (
            <div className="p-3 text-sm text-center text-red-200 bg-red-800 bg-opacity-50 rounded-md">
              {error}
            </div>
          )}

          {/* Username */}
          <div>
            <label 
              htmlFor="username" 
              className="block text-sm font-medium text-gray-300"
            >
              UserName
            </label>
            <input
              id="username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="ceo / hr / payroll"
            />
          </div>

          {/* Password */}
          <div>
            <label 
              htmlFor="password" 
              className="block text-sm font-medium text-gray-300"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Gõ '1234' để demo"
            />
          </div>

          {/* Nút Đăng nhập */}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full px-4 py-2 font-medium text-white bg-blue-600 rounded-md shadow-sm 
                          hover:bg-blue-700 
                          focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-gray-800
                          disabled:bg-blue-800 disabled:cursor-not-allowed`}
            >
              {isLoading ? 'Đang xử lý...' : 'Login'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}; 

export default LoginPage;
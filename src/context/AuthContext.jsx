// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Lấy vai trò từ localStorage khi khởi tạo, hoặc mặc định là null
  const [userRole, setUserRole] = useState(() => localStorage.getItem('userRole') || null);
  const navigate = useNavigate();

  // Hàm giả lập đăng nhập
  const login = (username, password) => {
    // --- Đây là nơi bạn sẽ gọi API đăng nhập thật ---
    // Ví dụ: const response = await api.post('/login', { username, password });
    // const role = response.data.role;
    // --------------------------------------------------

    // Logic giả lập:
    let role = null;
    if (username === 'ceo' && password === '1234') {
      role = 'CEO';
    } else if (username === 'hr' && password === '1234') {
      role = 'HR';
    } else if (username === 'payroll' && password === '1234') {
      role = 'PAYROLL';
    } else {
      // Đăng nhập thất bại
      return false; 
    }

    if (role) {
      setUserRole(role);
      localStorage.setItem('userRole', role); // Lưu vào localStorage để duy trì trạng thái
      // Chuyển hướng sau khi đăng nhập thành công
      if (role === 'CEO') {
        navigate('/dashboard');
      } else if (role === 'HR') {
        navigate('/report/vacation');
      } else if (role === 'PAYROLL') {
        navigate('/report/benefits');
      }
      return true; // Đăng nhập thành công
    }
    return false; // Đăng nhập thất bại
  };

  // Hàm đăng xuất
  const logout = () => {
    setUserRole(null);
    localStorage.removeItem('userRole'); // Xóa vai trò khỏi localStorage
    navigate('/login'); // Chuyển hướng về trang đăng nhập
  };

  // Giá trị sẽ được cung cấp cho các component con
  const authContextValue = {
    userRole,
    login,
    logout,
    isLoggedIn: !!userRole, // Kiểm tra xem đã đăng nhập chưa
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook tùy chỉnh để sử dụng AuthContext dễ dàng
export const useAuth = () => {
  return useContext(AuthContext);
};
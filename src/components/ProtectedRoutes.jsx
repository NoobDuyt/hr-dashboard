
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
  const { isLoggedIn, userRole } = useAuth();

  // Kiểm tra xem người dùng đã đăng nhập chưa
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />; // Chưa đăng nhập thì chuyển hướng về Login
  }

  // Kiểm tra xem người dùng có vai trò được phép hay không
  if (allowedRoles && allowedRoles.indexOf(userRole) === -1) {
    // Nếu không có quyền, chuyển hướng về trang phù hợp với vai trò của họ
    if (userRole === 'CEO') {
      return <Navigate to="/dashboard" replace />;
    } else if (userRole === 'HR') {
      return <Navigate to="/report/vacation" replace />;
    } else if (userRole === 'PAYROLL') {
      return <Navigate to="/report/benefits" replace />;
    }
    // Trường hợp không xác định vai trò, đưa về Login
    return <Navigate to="/login" replace />; 
  }

  // Nếu đã đăng nhập và có quyền, cho phép truy cập component con
  return <Outlet />;
};

export default ProtectedRoute;
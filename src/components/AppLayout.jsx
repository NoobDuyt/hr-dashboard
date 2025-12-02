// src/components/AppLayout.jsx
import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { FiHome, FiDollarSign, FiCalendar, FiBriefcase, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const AppLayout = () => {
  const { logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: FiHome, roles: ['CEO'] }, // Chỉ CEO
    { name: 'Thu nhập', path: '/report/earnings', icon: FiDollarSign, roles: ['CEO', 'HR'] },
    { name: 'Nghỉ phép', path: '/report/vacation', icon: FiCalendar, roles: ['HR'] },
    { name: 'Phúc lợi', path: '/report/benefits', icon: FiBriefcase, roles: ['HR', 'PAYROLL'] }, // Cho cả HR & Payroll, nhưng HR sẽ thấy qua layout này
    { name: 'Cảnh báo', path: '/alerts', icon: FiBell, roles: ['CEO'] }, // Chỉ CEO
  ];

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Sidebar - Chỉ hiển thị cho HR Manager */}
      <aside className="w-64 bg-gray-800 p-6 flex flex-col shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-8">HR Portal</h2>
        <nav className="flex-1">
          <ul className="space-y-3">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  // activeClassName không còn dùng, thay bằng className với hàm
                  className={({ isActive }) =>
                    `flex items-center p-3 rounded-md transition-colors 
                    ${isActive ? 'bg-blue-700 text-white' : 'text-gray-300 hover:bg-gray-700'}`
                  }
                >
                  {React.createElement(item.icon, { className: 'mr-3' })}
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* Nút Đăng xuất */}
        <button
          onClick={logout}
          className="flex items-center p-3 rounded-md transition-colors bg-red-600 hover:bg-red-700 text-white mt-auto"
        >
          <FiLogOut className="mr-3" />
          Đăng xuất
        </button>
      </aside>

      {/* Nội dung chính */}
      <main className="flex-1">
        <Outlet /> {/* Nơi các component Route con sẽ được render */}
      </main>
    </div>
  );
};

export default AppLayout;
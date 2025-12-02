// src/pages/mainDashBoard.jsx

import React, { useState } from 'react';
// import { useAuth } from '../context/AuthContext'; dùng điều hướng, sau này fix thì dùng
import { 
  FiDollarSign, FiBarChart, FiBell, FiCalendar, FiFilter, 
  FiChevronDown, FiArrowRight, FiActivity, FiBriefcase, 
  FiLogOut 
} from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'; //thư viện biểu đồ

const earningsTrendData = [
  { month: 'Tháng 1', ytd: 4000, ly: 3500 },
  { month: 'Tháng 2', ytd: 4500, ly: 3800 },
  { month: 'Tháng 3', ytd: 5000, ly: 4200 },
  { month: 'Tháng 4', ytd: 5200, ly: 4500 },
  { month: 'Tháng 5', ytd: 5500, ly: 4800 },
  { month: 'Tháng 6', ytd: 6000, ly: 5200 },
  { month: 'Tháng 7', ytd: 6300, ly: 5500 },
  { month: 'Tháng 8', ytd: 6800, ly: 5800 },
  { month: 'Tháng 9', ytd: 7200, ly: 6200 },
  { month: 'Tháng 10', ytd: 5200, ly: 7200 },
  { month: 'Tháng 11', ytd: 4200, ly: 3200 },
  { month: 'Tháng 12', ytd: 9200, ly: 8200 },

  // Thêm dữ liệu cho các tháng còn lại nếu cần
];

// --- (GIẢ LẬP) Component Biểu đồ ---
const MockChart = () => (
  <div className="h-64 rounded-lg flex items-center justify-center text-gray-500">
    <FiBarChart className="w-24 h-24 opacity-20" />
    <p className="ml-4">Biểu đồ Xu hướng (Earnings Trend YTD vs. LY) sẽ hiển thị ở đây</p>
  </div>
);

// --- Component Chính Của Dashboard ---
const MainDashboard = () => {
  const [filterQuarter, setFilterQuarter] = useState('Q3');
  const [filterDepartment, setFilterDepartment] = useState('All');
  // const { logout } = useAuth(); // dùng điều hướng, sau này fix thì dùng

  const logout = () => {
    console.log("Nút Đăng xuất (giả lập) đã được nhấn.");
    alert("Đăng xuất (mock)!");
  };

  const alerts = [
    { id: 1, icon: FiBriefcase, text: 'Kỷ niệm 5 năm làm việc của Alex!', type: 'info' },
    { id: 2, icon: FiActivity, text: 'Jane đã vượt quá giới hạn ngày nghỉ.', type: 'warning' },
    { id: 3, icon: FiDollarSign, text: 'Gói phúc lợi của Mark đã được cập nhật.', type: 'info' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      {/* HEADER & BỘ LỌC */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Main Dashboard</h1>
        
        <div className="flex items-center space-x-4">
          
          {/* Nút Đăng xuất */}
          <button
            onClick={logout}
            className="flex items-center py-2 px-4 text-sm bg-red-600 hover:bg-red-700 rounded-md text-white"
          >
            <FiLogOut className="mr-2" />
            Log out
          </button>
          
          <FiFilter className="text-gray-400" />
          
          {/* Bộ lọc Quý (Quarter) */}
          <div className="relative">
            <select
              value={filterQuarter}
              onChange={(e) => setFilterQuarter(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 text-white py-2 px-4 pr-8 rounded-md leading-tight focus:outline-none focus:bg-gray-700 focus:border-blue-500"
            >
              <option value="Q1">Q1</option>
              <option value="Q2">Q2</option>
              <option value="Q3">Q3</option>
              <option value="Q4">Q4</option>
            </select>
            <FiChevronDown className="absolute right-3 top-3 pointer-events-none text-gray-400" />
          </div>

          {/* Bộ lọc Phòng ban (Department) */}
          <div className="relative">
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 text-white py-2 px-4 pr-8 rounded-md leading-tight focus:outline-none focus:bg-gray-700 focus:border-blue-500"
            >
              <option value="All">All Departments</option>
              <option value="Sales">Sales</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
            </select>
            <FiChevronDown className="absolute right-3 top-3 pointer-events-none text-gray-400" />
          </div>
        </div>
      </header>

      {/* LƯỚI GIAO DIỆN CHÍNH */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* CỘT TRÁI (KPIs & Biểu đồ) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Hàng Các Ô KPI (KPI Tiles) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* LỖI 2: XÓA COMMENT SAI CÚ PHÁP Ở ĐÂY VÀ SẮP XẾP LẠI */}
            
            <KpiCard 
              title="Total Earnings (YTD)"
              value="$15.2M"
              icon={<FiDollarSign className="text-green-400" />}
              onClick={() => console.log('Chuyển đến Earnings Report (UC02)...')}
            />
            
            <KpiCard 
              title="Vacation Days Used"
              value="1,200"
              icon={<FiCalendar className="text-yellow-400" />}
              onClick={() => console.log('Chuyển đến Vacation Report (UC03)...')}
            />
            
            <KpiCard 
              title="Avg. Benefit Cost"
              value="$850"
              icon={<FiBriefcase className="text-blue-400" />}
              onClick={() => console.log('Chuyển đến Benefits Report (UC04)...')}
            />
            
            <KpiCard 
              title="Active Alerts"
              value={alerts.length}
              icon={<FiBell className="text-red-400" />}
              onClick={() => console.log('Chuyển đến Alerts Page (UC05)...')}
            />
          </div>
          
          {/* Biểu đồ Xu hướng */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Earnings Trend (YTD vs. LY)</h2>


            <MockChart />


          </div>
        </div>

        {/* CỘT PHẢI (Cảnh báo) */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Recent Alerts</h2>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div 
                key={alert.id}
                className={`flex items-center p-4 rounded-md 
                            ${alert.type === 'warning' ? 'bg-yellow-900 bg-opacity-30' : 'bg-gray-700'}`}
              >
                <div className={`p-2 rounded-full mr-4 
                                ${alert.type === 'warning' ? 'bg-yellow-500 text-gray-900' : 'bg-blue-600 text-white'}`}>
                  <alert.icon />
                </div>
                <span className={`flex-1 text-sm ${alert.type === 'warning' ? 'text-yellow-300' : 'text-gray-200'}`}>
                  {alert.text}
                </span>
              </div>
            ))}
            <button className="w-full mt-4 py-2 px-4 text-sm text-blue-300 hover:text-white hover:bg-blue-600 rounded-md transition-colors">
              View all alerts
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

// Component KpiCard (Tái sử dụng)
const KpiCard = ({ title, value, icon, onClick }) => (
  <div 
    className="bg-gray-800 p-5 rounded-lg shadow-lg flex items-center justify-between cursor-pointer
               group hover:bg-gray-700 transition-colors" // Thêm 'group' để hover hoạt động
    onClick={onClick}
  >
    <div>
      <p className="text-sm text-gray-400">{title}</p>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
    <div className="text-4xl opacity-70">
      {icon}
    </div>
    <FiArrowRight className="absolute bottom-2 right-2 text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
  </div>
);

export default MainDashboard;

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './pages/alertPage.jsx'
//import App from './pages/employDetail.jsx'
//import App from './pages/earningReport.jsx'
//import App from './pages/benefitReport.jsx'
import App from './pages/vacationReport.jsx'
//import App from './pages/mainDashBoard.jsx'
//import App from './pages/login.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

//src/main.jsx




// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import './index.css'; // Đảm bảo CSS Tailwind được import

// // Import các Page Components
// import LoginPage from './pages/login';
// import MainDashboard from './pages/mainDashBoard';
// import EarningsReport from './pages/earningReport';
// import VacationReport from './pages/vacationReport';
// import BenefitsReport from './pages/benefitReport';
// import AlertsPage from './pages/alertPage';
// import EmployeeDetail from './pages/employDetail';

// // Import các Components cho Authentication và Layout
// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './components/ProtectedRoutes';
// import AppLayout from './components/AppLayout'; // Layout cho HR

// // Component Trang lỗi 404
// const NotFound = () => (
//   <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center text-center">
//     <div>
//       <h1 className="text-5xl font-bold mb-4">404</h1>
//       <p className="text-xl">Trang bạn tìm không tồn tại.</p>
//       <p className="text-md text-gray-400 mt-2">Kiểm tra lại đường dẫn hoặc <a href="/login" className="text-blue-500 hover:underline">quay về trang đăng nhập</a>.</p>
//     </div>
//   </div>
// );

// // Component cho trang chính dựa trên vai trò (Để chuyển hướng mặc định)
// const RoleBasedHome = () => {
//   const { userRole } = useAuth();
//   if (userRole === 'CEO') return <Navigate to="/dashboard" replace />;
//   if (userRole === 'HR') return <Navigate to="/report/vacation" replace />;
//   if (userRole === 'PAYROLL') return <Navigate to="/report/benefits" replace />;
//   return <Navigate to="/login" replace />; // Mặc định nếu không có vai trò
// };

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <AuthProvider> {/* Bọc toàn bộ ứng dụng bằng AuthProvider */}
//         <Routes>
//           {/* Public Route: Trang Đăng nhập */}
//           <Route path="/login" element={<LoginPage />} />
          
//           {/* Route chuyển hướng mặc định sau login hoặc nếu chưa có vai trò */}
//           <Route path="/" element={<RoleBasedHome />} />

//           {/* Protected Routes cho CEO */}
//           <Route element={<ProtectedRoute allowedRoles={['CEO']} />}>
//             <Route path="/dashboard" element={<MainDashboard />} />
//             <Route path="/report/earnings" element={<EarningsReport />} />
//             <Route path="/alerts" element={<AlertsPage />} />
//             <Route path="/employee/:id" element={<EmployeeDetail />} />
//           </Route>

//           {/* Protected Routes cho HR Manager (sử dụng AppLayout có Sidebar) */}
//           <Route element={<ProtectedRoute allowedRoles={['HR']} />}>
//             <Route element={<AppLayout />}> {/* Layout với sidebar */}
//               <Route path="/report/vacation" element={<VacationReport />} />
//               <Route path="/report/earnings" element={<EarningsReport />} />
//               <Route path="/report/benefits" element={<BenefitsReport />} /> {/* HR cũng có thể xem Benefits */}
//               <Route path="/employee/:id" element={<EmployeeDetail />} />
//             </Route>
//           </Route>

//           {/* Protected Routes cho Payroll Manager (riêng biệt, không sidebar) */}
//           <Route element={<ProtectedRoute allowedRoles={['PAYROLL']} />}>
//             <Route path="/report/benefits" element={<BenefitsReport />} />
//             {/* Payroll Manager không có quyền truy cập các báo cáo khác */}
//           </Route>

//           {/* Fallback Route: Trang 404 Not Found */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </AuthProvider>
//     </BrowserRouter>
//   </React.StrictMode>
// );
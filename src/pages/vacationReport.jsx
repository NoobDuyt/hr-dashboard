import React, { useState, useMemo } from 'react';
import {
  FiFilter, FiChevronDown, FiDownload, FiAlertTriangle,
  FiCheckCircle, FiPieChart
} from 'react-icons/fi';
import ExportModal from '../components/ExportModal.jsx';

// --- (GIẢ LẬP) Component Biểu đồ ---
// Mô phỏng biểu đồ "Sử dụng theo Phòng ban"
const MockChart = () => (
  <div className="h-64 rounded-lg flex items-center justify-center text-gray-500">
    <FiPieChart className="w-24 h-24 opacity-20" />
    <p className="ml-4">Vacation usage by department chart</p> // Changed text
  </div>
);

// dữ liệu giả mockup, gọi api để cập nhật chỗ ni

const mockVacationData = [
  { id: 101, name: 'Alex Johnson', department: 'Sales', allowed: 15, taken: 10 },
  { id: 102, name: 'Jane Doe', department: 'Engineering', allowed: 15, taken: 16 }, // Vượt quá
  { id: 103, name: 'Mark Smith', department: 'Marketing', allowed: 12, taken: 12 },
  { id: 104, name: 'Sarah Chen', department: 'Engineering', allowed: 15, taken: 17 }, // Vượt quá
  { id: 105, name: 'Tom Lee', department: 'Sales', allowed: 20, taken: 10 },
  { id: 106, name: 'Emily White', department: 'Marketing', allowed: 15, taken: 8 },
];

// --- Component Chính Của Báo Cáo ---
const VacationReport = () => {
  // State để quản lý các bộ lọc
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All'); // 'All', 'Exceeded'
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Logic lọc dữ liệu dựa trên state (Sẵn sàng cho back-end)
  // useMemo giúp tối ưu hiệu suất, chỉ lọc lại khi data hoặc filter thay đổi
  const filteredData = useMemo(() => {
    return mockVacationData.filter(emp => {
      const matchesDept = departmentFilter === 'All' || emp.department === departmentFilter;

      const isExceeding = emp.taken > emp.allowed;
      const matchesStatus = statusFilter === 'All' || (statusFilter === 'Exceeded' && isExceeding);

      return matchesDept && matchesStatus;
    });
  }, [departmentFilter, statusFilter]); // Chỉ chạy lại khi filter thay đổi

  // Kiểm tra (cho Alternate Flow)
  const hasExceedingInFiltered = filteredData.some(emp => emp.taken > emp.allowed);

  // Xử lý sự kiện click vào hàng (để xem chi tiết nhân viên)
  const handleRowClick = (employeeId) => {
    console.log(`Đang mở chi tiết cho Nhân viên ID: ${employeeId} (UC_Detail)...`);
    // Logic chuyển hướng đến trang Employee Detail
  };

  // Xử... lý sự kiện click nút Export (UC06)
  // const handleExport = () => { // No longer needed
  //   console.log('Đang xuất báo cáo (UC06)...');
  //   // Logic gọi API để xuất file
  // };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      {/* header và bộ lọc */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Vacation Report</h1> {/* Changed title */}

        <div className="flex items-center space-x-4">
          <FiFilter className="text-gray-400" />

          {/* Bộ lọc Trạng thái  của UC03 */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 text-white py-2 px-4 pr-8 rounded-md"
            >
              <option value="All">All Statuses</option> {/* Changed text */}
              <option value="Exceeded">Show Exceeded Only</option> {/* Changed text */}
            </select>
            <FiChevronDown className="absolute right-3 top-3 pointer-events-none text-gray-400" />
          </div>

          {/* Bộ lọc Phòng ban */}
          <div className="relative">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 text-white py-2 px-4 pr-8 rounded-md"
            >
              <option value="All">All Departments</option> {/* Changed text */}
              <option value="Sales">Sales</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
            </select>
            <FiChevronDown className="absolute right-3 top-3 pointer-events-none text-gray-400" />
          </div>
        </div>
      </header>

      {/* lưới giao diện chính */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* biểu đồ */}
        <div className="lg:col-span-1 bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Usage by Department</h2> {/* Changed text */}
          <MockChart />
        </div>

        {/* bảng phải là bảng dữ liệu chi tiết */}
        <div className="lg:col-span-2">
          {/* Thông báo Alternate Flow (AF1) - Nếu không có ai vi phạm */}
          {statusFilter === 'All' && !hasExceedingInFiltered && (
            <div className="flex items-center p-4 mb-4 text-sm text-green-300 bg-green-900 bg-opacity-30 rounded-lg">
              <FiCheckCircle className="mr-3 text-green-400" />
              Good! No employees are currently exceeding their vacation limit. {/* Changed text */}
            </div>
          )}

          {/* Bảng dữ liệu */}
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="flex justify-between items-center p-6">
              <h2 className="text-xl font-semibold">Employee Vacation Details</h2> {/* Changed text */}
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center py-2 px-4 text-sm bg-blue-600 hover:bg-blue-700 rounded-md"
              >
                <FiDownload className="mr-2" />
                Export Report {/* Changed text */}
              </button>
            </div>

            {/* Table */}
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-700 bg-opacity-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Employee</th> {/* Changed text */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Department</th> {/* Changed text */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Allowed</th> {/* Changed text */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Taken</th> {/* Changed text */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Remaining</th> {/* Changed text */}
                </tr>
              </thead>
              <tbody className="bg-gray-800 divide-y divide-gray-700">
                {filteredData.map((emp) => {
                  const isExceeding = emp.taken > emp.allowed;
                  const remaining = emp.allowed - emp.taken;

                  return (
                    // highlight nhân viên vi phạm theo uc03
                    <tr
                      key={emp.id}
                      onClick={() => handleRowClick(emp.id)}
                      className={`cursor-pointer hover:bg-gray-700 transition-colors
                                  ${isExceeding ? 'bg-yellow-900 bg-opacity-30 text-yellow-300' : ''}`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">{emp.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{emp.department}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{emp.allowed}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="flex items-center">
                          {emp.taken}
                          {isExceeding && (
                            <FiAlertTriangle className="ml-2 text-yellow-400" title="Exceeded limit!" /> // Changed text
                          )}
                        </span>
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap font-medium ${remaining < 0 ? 'text-red-400' : ''}`}>
                        {remaining}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <ExportModal
        show={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default VacationReport;
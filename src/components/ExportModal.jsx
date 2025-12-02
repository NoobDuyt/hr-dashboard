

import React, { useState } from 'react';
import { FiX, FiFileText, FiGrid, FiCalendar, FiDownload, FiChevronDown } from 'react-icons/fi';

/*
  Component này sẽ nhận 2 props:
  1. show: (boolean) để quyết định có hiển thị modal hay không.
  2. onClose: (function) một hàm để đóng modal khi người dùng nhấn nút 'X' hoặc 'Hủy'.
*/
const ExportModal = ({ show, onClose }) => {
  const [format, setFormat] = useState('PDF');
  const [dateRange, setDateRange] = useState('current');

  if (!show) {
    return null; // Không hiển thị gì nếu 'show' là false
  }

  // Xử lý logic khi nhấn nút "Xác nhận Xuất"
  const handleExport = () => {
    console.log(`Đang xuất file...
      Định dạng: ${format}
      Khoảng thời gian: ${dateRange}
    `);
    
    // --- LOGIC GỌI API (UC06) SẼ Ở ĐÂY ---
    // 1. Gọi API (ví dụ: api.exportReport(format, dateRange))
    // 2. API trả về một URL hoặc một file blob
    // 3. Kích hoạt trình duyệt tải file đó về
    // -------------------------------------

    onClose(); // Đóng modal sau khi hoàn tất
  };

  return (
    // Lớp nền mờ (Backdrop)
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
      
      {/* Khung Modal */}
      <div className="relative w-full max-w-lg p-8 bg-gray-800 rounded-lg shadow-xl">
        
        {/* Nút Đóng (X) */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <FiX className="w-6 h-6" />
        </button>
        
        {/* Header Modal */}
        <div className="flex items-center mb-6">
          <div className="p-3 bg-blue-600 rounded-full mr-4">
            <FiDownload className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Export Report</h2>
        </div>

        {/* Thân Modal (Form tùy chọn) */}
        <div className="space-y-6">
          
          {/* Tùy chọn 1: Định dạng File */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Select file format
            </label>
            <div className="grid grid-cols-2 gap-4">
              <FormatButton
                icon={<FiFileText />}
                label="PDF"
                isActive={format === 'PDF'}
                onClick={() => setFormat('PDF')}
              />
              <FormatButton
                icon={<FiGrid />}
                label="CSV"
                isActive={format === 'CSV'}
                onClick={() => setFormat('CSV')}
              />
            </div>
          </div>

          {/* Tùy chọn 2: Khoảng thời gian (Yêu cầu mục 4.3.8) */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Select date range
            </label>
            <div className="relative">
              <FiCalendar className="absolute left-3 top-3.5 text-gray-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full appearance-none bg-gray-700 border border-gray-600 text-white
                           py-3 px-10 rounded-md focus:outline-none focus:border-blue-500"
              >
                <option value="current">Current View</option>
                <option value="q3">Quý 3 (2025)</option>
                <option value="ytd">Từ đầu năm đến nay (YTD)</option>
                <option value="all">Tất cả dữ liệu</option>
              </select>
              <FiChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" />
            </div>
          </div>
          
          {/* Nút Hành động */}
          <div className="flex justify-end space-x-4 pt-4">
            <button
              onClick={onClose}
              className="py-2 px-5 text-sm font-medium text-gray-300 bg-gray-700
                         hover:bg-gray-600 rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={handleExport}
              className="py-2 px-5 text-sm font-medium text-white bg-blue-600
                         hover:bg-blue-700 rounded-md"
            >
              Confirm Export
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

// --- Component con cho Nút Chọn Định dạng (Tái sử dụng) ---
const FormatButton = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center p-6 rounded-lg border-2
                transition-colors ${
                  isActive
                    ? 'bg-blue-900 bg-opacity-30 border-blue-500 text-blue-300'
                    : 'bg-gray-700 border-gray-600 text-gray-400 hover:bg-gray-600'
                }`}
  >
    {React.cloneElement(icon, { className: 'w-8 h-8 mb-2' })}
    <span className="font-medium">{label}</span>
  </button>
);

export default ExportModal;
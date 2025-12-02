import React, { useState, useMemo } from 'react';
import { 
  FiFilter, FiChevronDown, FiDownload, FiPieChart, 
  FiUsers, FiDollarSign, FiRepeat 
} from 'react-icons/fi';
import ExportModal from '../components/ExportModal.jsx'; 

// --- (GIẢ LẬP) Component Biểu đồ ---
// Mô phỏng biểu đồ tròn "Phân bổ theo Gói"
const MockPieChart = () => (
  <div className="h-64 rounded-lg flex items-center justify-center text-gray-500">
    <FiPieChart className="w-24 h-24 opacity-20" />
    <p className="ml-4">Pie chart of distribution by plan</p>
  </div>
);

// dữ liệu giả lập mockup, gọi api thay đổi chỗ ni
const mockPlanData = [
  { id: 'P01', planType: 'Gold Plan', avgCost: 1250, memberCount: 52, isShareholderOnly: true },
  { id: 'P02', planType: 'Silver Plan', avgCost: 850, memberCount: 150, isShareholderOnly: false },
  { id: 'P03', planType: 'Bronze Plan', avgCost: 400, memberCount: 85, isShareholderOnly: false },
];

const mockRecentChanges = [
  { id: 1, name: 'Mark Smith', oldPlan: 'Silver Plan', newPlan: 'Gold Plan', date: '2025-10-20' },
  { id: 2, name: 'Anna Bell', oldPlan: 'Bronze Plan', newPlan: 'Silver Plan', date: '2025-10-18' },
  { id: 3, name: 'Jim Halpert', oldPlan: 'Silver Plan', newPlan: 'Silver Plan (Renewal)', date: '2025-10-17' },
];

// --- Component Chính Của Báo Cáo ---
const BenefitsReport = () => {
  // State để quản lý bộ lọc (Yêu cầu UC04)
  const [filterShareholder, setFilterShareholder] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Logic lọc dữ liệu bảng
  const filteredPlanData = useMemo(() => {
    return mockPlanData.filter(plan => {
      if (filterShareholder === 'All') return true;
      if (filterShareholder === 'Shareholder') return plan.isShareholderOnly === true;
      if (filterShareholder === 'NonShareholder') return plan.isShareholderOnly === false;
      return true;
    });
  }, [filterShareholder]);

  // Xử lý sự kiện click nút Export (UC06)
  // const handleExport = () => { // No longer needed
  //   console.log('Đang xuất báo cáo Phúc lợi (UC06)...');
  //   // Logic gọi API để xuất file
  // };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      {/* === HEADER === */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Benefits Report</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center py-2 px-4 text-sm bg-blue-600 hover:bg-blue-700 rounded-md"
        >
          <FiDownload className="mr-2" />
          Export Report
        </button>
      </header>

      {/* === LƯỚI GIAO DIỆN CHÍNH === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* phần trái biểu đồ và thay đổi*/}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Biểu đồ tròn */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Distribution by Plan</h2>
            <MockPieChart />
          </div>

          {/* Danh sách thay đổi gần đây yêu cầu UC04 */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Recent Benefit Changes</h2>
            <div className="space-y-4">
              {mockRecentChanges.map((change) => (
                <div key={change.id} className="flex items-start p-4 bg-gray-700 rounded-md">
                  <div className="p-2 bg-blue-600 rounded-full mr-4 mt-1">
                    <FiRepeat />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{change.name}</p>
                    <p className="text-sm text-gray-300">
                      From <span className="font-medium text-yellow-400">{change.oldPlan}</span> to <span className="font-medium text-green-400">{change.newPlan}</span>
                    </p>
                    <p className="text-xs text-gray-400">{change.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* phần phải bảng so sánh */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="flex justify-between items-center p-6">
              <h2 className="text-xl font-semibold">Benefit Plan Comparison</h2>
              
              {/* Bộ lọc từ yêu cầu UC04 */}
              <div className="flex items-center space-x-2">
                <FiFilter className="text-gray-400" />
                <div className="relative">
                  <select
                    value={filterShareholder}
                    onChange={(e) => setFilterShareholder(e.target.value)}
                    className="appearance-none bg-gray-700 border border-gray-600 text-white py-2 px-4 pr-8 rounded-md"
                  >
                    <option value="All">All Shareholders</option>
                    <option value="Shareholder">Shareholders Only</option>
                    <option value="NonShareholder">Non-Shareholders</option>
                  </select>
                  <FiChevronDown className="absolute right-3 top-3 pointer-events-none text-gray-400" />
                </div>
              </div>
            </div>

            {/* Bảng so sánh từ yêu cầu UC04 & 4.3 */}
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-700 bg-opacity-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Plan Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Average Cost</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Number of Members</th>
                </tr>
              </thead>
              <tbody className="bg-gray-800 divide-y divide-gray-700">
                {filteredPlanData.map((plan) => (
                  <tr key={plan.id} className="hover:bg-gray-700 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-medium text-blue-300">{plan.planType}</span>
                      {plan.isShareholderOnly && (
                        <span className="ml-2 text-xs text-yellow-400 bg-yellow-900 bg-opacity-30 px-2 py-0.5 rounded-full">
                          Shareholder
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="flex items-center text-green-400">
                        <FiDollarSign className="mr-1" /> {plan.avgCost.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="flex items-center">
                        <FiUsers className="mr-2 opacity-70" /> {plan.memberCount}
                      </span>
                    </td>
                  </tr>
                ))}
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

export default BenefitsReport;
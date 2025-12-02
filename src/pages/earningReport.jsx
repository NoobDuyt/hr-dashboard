import React, { useState, useMemo } from 'react';
import { 
  FiFilter, FiChevronDown, FiDownload, FiBarChart, 
  FiDollarSign, FiUser, FiBriefcase 
} from 'react-icons/fi';
import ExportModal from '../components/ExportModal.jsx'; 

// --- (MOCK) Chart Component ---
// Simulates the "Earnings by Department" chart
const MockBarChart = () => (
  <div className="h-64 rounded-lg flex items-center justify-center text-gray-500">
    <FiBarChart className="w-24 h-24 opacity-20" />
    <p className="ml-4">Earnings by Department chart will be displayed here</p>
  </div>
);

// Mock data, API call will update this
const mockEarningsData = [
  { id: 201, name: 'Alex Johnson', department: 'Sales', gender: 'Male', type: 'Full-time', isShareholder: true, baseSalary: 80000, bonus: 10000, total: 90000 },
  { id: 202, name: 'Jane Doe', department: 'Engineering', gender: 'Female', type: 'Full-time', isShareholder: false, baseSalary: 95000, bonus: 15000, total: 110000 },
  { id: 203, name: 'Mark Smith', department: 'Marketing', gender: 'Male', type: 'Part-time', isShareholder: false, baseSalary: 40000, bonus: 5000, total: 45000 },
  { id: 204, name: 'Sarah Chen', department: 'Engineering', gender: 'Female', type: 'Full-time', isShareholder: true, baseSalary: 100000, bonus: 20000, total: 120000 },
  { id: 205, name: 'Tom Lee', department: 'Sales', gender: 'Male', type: 'Full-time', isShareholder: false, baseSalary: 75000, bonus: 8000, total: 83000 },
  { id: 206, name: 'Emily White', department: 'Marketing', gender: 'Female', type: 'Full-time', isShareholder: false, baseSalary: 82000, bonus: 11000, total: 93000 },
];

// --- Main Report Component ---
const EarningsReport = () => {
  // State to manage filters (UC02 Requirement)
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [genderFilter, setGenderFilter] = useState('All');
  const [employeeTypeFilter, setEmployeeTypeFilter] = useState('All');
  const [shareholderFilter, setShareholderFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false); // State for export modal

  // Filter logic based on state
  const filteredData = useMemo(() => {
    return mockEarningsData.filter(emp => {
      const matchesDept = departmentFilter === 'All' || emp.department === departmentFilter;
      const matchesGender = genderFilter === 'All' || emp.gender === genderFilter;
      const matchesType = employeeTypeFilter === 'All' || emp.type === employeeTypeFilter;
      const matchesShareholder = shareholderFilter === 'All' || 
                                 (shareholderFilter === 'Yes' && emp.isShareholder) ||
                                 (shareholderFilter === 'No' && !emp.isShareholder);
      
      return matchesDept && matchesGender && matchesType && matchesShareholder;
    });
  }, [departmentFilter, genderFilter, employeeTypeFilter, shareholderFilter]);

  // Event handler for row click (to view employee details)
  const handleRowClick = (employeeId) => {
    console.log(`Opening details for Employee ID: ${employeeId} (UC_Detail)...`);
    // Navigation logic to Employee Detail page here
  };

  // Event handler for export
  // const handleExport = () => { // No longer needed, modal handles it
  //   console.log('Exporting Earnings Report (UC06)...');
  //   // API call to export file
  // };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      {/* === HEADER & FILTERS === */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Earnings Report</h1>
        
        <div className="flex items-center space-x-4">
          <FiFilter className="text-gray-400" />
          
          {/* Department Filter */}
          <div className="relative">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 text-white py-2 px-4 pr-8 rounded-md"
            >
              <option value="All">All Departments</option>
              <option value="Sales">Sales</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
            </select>
            <FiChevronDown className="absolute right-3 top-3 pointer-events-none text-gray-400" />
          </div>

          {/* Gender Filter */}
          <div className="relative">
            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 text-white py-2 px-4 pr-8 rounded-md"
            >
              <option value="All">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <FiChevronDown className="absolute right-3 top-3 pointer-events-none text-gray-400" />
          </div>

          {/* Employee Type Filter */}
          <div className="relative">
            <select
              value={employeeTypeFilter}
              onChange={(e) => setEmployeeTypeFilter(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 text-white py-2 px-4 pr-8 rounded-md"
            >
              <option value="All">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
            </select>
            <FiChevronDown className="absolute right-3 top-3 pointer-events-none text-gray-400" />
          </div>

          {/* Shareholder Filter */}
          <div className="relative">
            <select
              value={shareholderFilter}
              onChange={(e) => setShareholderFilter(e.target.value)}
              className="appearance-none bg-gray-800 border border-gray-700 text-white py-2 px-4 pr-8 rounded-md"
            >
              <option value="All">All Shareholders</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            <FiChevronDown className="absolute right-3 top-3 pointer-events-none text-gray-400" />
          </div>
        </div>
      </header>

      {/* === MAIN LAYOUT GRID === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column chart */}
        <div className="lg:col-span-1 bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Earnings by Department</h2>
          <MockBarChart />
        </div>

        {/* Right column data table */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="flex justify-between items-center p-6">
              <h2 className="text-xl font-semibold">Employee Earning Details</h2>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center py-2 px-4 text-sm bg-blue-600 hover:bg-blue-700 rounded-md"
              >
                <FiDownload className="mr-2" />
                Export Report
              </button>
            </div>

            {/* Table */}
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-700 bg-opacity-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Base Salary</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Bonus</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Total</th>
                </tr>
              </thead>
              <tbody className="bg-gray-800 divide-y divide-gray-700">
                {filteredData.map((emp) => (
                  <tr 
                    key={emp.id}
                    onClick={() => handleRowClick(emp.id)}
                    className="cursor-pointer hover:bg-gray-700 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-medium text-blue-300">{emp.name}</span>
                      {emp.isShareholder && (
                        <span className="ml-2 text-xs text-yellow-400 bg-yellow-900 bg-opacity-30 px-2 py-0.5 rounded-full">
                          Shareholder
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{emp.department}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="flex items-center text-gray-300">
                        <FiDollarSign className="mr-1 text-green-400" /> {emp.baseSalary.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="flex items-center text-gray-300">
                        <FiDollarSign className="mr-1 text-purple-400" /> {emp.bonus.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-bold">
                      <span className="flex items-center text-green-500">
                        <FiDollarSign className="mr-1" /> {emp.total.toLocaleString()}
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

export default EarningsReport;
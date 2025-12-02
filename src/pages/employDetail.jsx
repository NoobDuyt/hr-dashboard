import React from 'react';
import {
  FiUser, FiCalendar, FiDollarSign, FiBriefcase, FiCheckSquare,
  FiArrowLeft, FiFlag, FiHash
} from 'react-icons/fi';

// Mock data, API call will update this
const mockEmployeeData = {
  id: 202,
  fullName: 'Jane Doe', // [cite: 83]
  department: 'Engineering',
  hireDate: '2022-03-15', // [cite: 83]
  isShareholder: false, // [cite: 83]
  type: 'Full-time',
  
  // Data from Earnings Table [cite: 83]
  baseSalary: 95000,
  bonus: 15000,
  totalEarning: 110000,

  // Data from Vacation Table [cite: 83]
  vacationLimit: 15,
  daysTaken: 16,
  daysRemaining: -1,
};

// --- Main Detail Page Component ---
const EmployeeDetail = () => {
  // Mock data retrieval (will be state in a real app)
  const employee = mockEmployeeData;

  const handleGoBack = () => {
    console.log('Returning to report page...');
    // Go back logic (e.g., React Router's history.back())
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      {/* === HEADER & RETURN BUTTON === */}
      <header className="flex justify-between items-center mb-8">
        <div className="flex items-center">
          <img
            className="h-16 w-16 rounded-full object-cover mr-4"
            src={`https://i.pravatar.cc/150?u=${employee.id}`} // Mock avatar
            alt={employee.fullName}
          />
          <div>
            <h1 className="text-3xl font-bold text-white">{employee.fullName}</h1>
            <p className="text-lg text-gray-400">{employee.department} Department</p>
          </div>
        </div>
        
        <button
          onClick={handleGoBack}
          className="flex items-center py-2 px-4 text-sm bg-gray-700 hover:bg-gray-600 rounded-md"
        >
          <FiArrowLeft className="mr-2" />
          Return to Report
        </button>
      </header>

      {/* === DETAILS GRID === */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* --- COLUMN 1: Personal Information --- */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">Personal Information</h2>
          <div className="space-y-4">
            <InfoRow icon={<FiHash />} label="Employee ID" value={employee.id} />
            <InfoRow icon={<FiBriefcase />} label="Department" value={employee.department} />
            <InfoRow icon={<FiCalendar />} label="Hire Date" value={employee.hireDate} />
            <InfoRow icon={<FiUser />} label="Employee Type" value={employee.type} />
            <InfoRow 
              icon={<FiCheckSquare />} 
              label="Shareholder" 
              value={employee.isShareholder ? 'Yes' : 'No'}
              valueClass={employee.isShareholder ? 'text-green-400' : 'text-gray-300'}
            />
          </div>
        </div>

        {/* --- COLUMN 2: Earning Information --- */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">Earning Information</h2>
          <div className="space-y-4">
            <InfoRow 
              icon={<FiDollarSign />} 
              label="Base Salary" 
              value={`$${employee.baseSalary.toLocaleString()}`}
              valueClass="text-green-400"
            />
            <InfoRow 
              icon={<FiDollarSign />} 
              label="Bonus" 
              value={`$${employee.bonus.toLocaleString()}`}
              valueClass="text-purple-400"
            />
            <InfoRow 
              icon={<FiDollarSign />} 
              label="Total Earning" 
              value={`$${employee.totalEarning.toLocaleString()}`}
              valueClass="text-green-300 text-lg font-bold"
            />
          </div>
        </div>

        {/* --- COLUMN 3: Vacation Information --- */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">Vacation Information</h2>
          <div className="space-y-4">
            <InfoRow icon={<FiFlag />} label="Vacation Limit" value={employee.vacationLimit} />
            <InfoRow icon={<FiFlag />} label="Days Taken" value={employee.daysTaken} />
            <InfoRow 
              icon={<FiFlag />} 
              label="Days Remaining" 
              value={employee.daysRemaining}
              valueClass={employee.daysRemaining < 0 ? 'text-red-400 font-bold' : 'text-gray-300'}
            />
            {employee.daysRemaining < 0 && (
              <p className="text-yellow-400 text-sm mt-4">
                * This employee has exceeded the vacation limit.
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

// --- Reusable Info Row Component ---
const InfoRow = ({ icon, label, value, valueClass = 'text-white' }) => (
  <div className="flex items-center justify-between">
    <span className="flex items-center text-gray-400">
      {React.cloneElement(icon, { className: 'mr-3' })}
      {label}
    </span>
    <span className={`font-medium ${valueClass}`}>
      {value}
    </span>
  </div>
);

export default EmployeeDetail;
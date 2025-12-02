// src/pages/AlertsPage.jsx

import React, { useState, useMemo } from 'react';
import { 
  FiBell, FiCheck, FiAlertTriangle, FiBriefcase, FiFilter, 
  FiEye, FiInbox 
} from 'react-icons/fi';

// --- Mock Data ---
// This data will be replaced by an API call
// 'Active' or 'Read'
const initialAlerts = [
  { id: 1, type: 'warning', icon: FiAlertTriangle, text: 'Jane Doe has exceeded the vacation limit.', date: '2025-10-21', status: 'Active' },
  { id: 2, type: 'info', icon: FiBriefcase, text: '5-Year work anniversary for Alex Johnson.', date: '2025-10-21', status: 'Active' },
  { id: 3, type: 'info', icon: FiBriefcase, text: 'Mark Smith\'s benefit plan has been updated.', date: '2025-10-20', status: 'Active' },
  { id: 4, type: 'system', icon: FiCheck, text: 'Q3 Earnings Report has been generated.', date: '2025-10-19', status: 'Read' },
  { id: 5, type: 'warning', icon: FiAlertTriangle, text: 'Sarah Chen has exceeded the vacation limit.', date: '2025-10-18', status: 'Read' },
];

// --- Main Alerts Page Component ---
const AlertsPage = () => {
  // State to manage the alerts list (API-ready)
  const [alerts, setAlerts] = useState(initialAlerts);
  // State for the filter
  const [filter, setFilter] = useState('Active'); // 'All', 'Active', 'Read'

  // Filter logic based on state (Memoized for performance)
  const filteredAlerts = useMemo(() => {
    if (filter === 'All') {
      return alerts;
    }
    return alerts.filter(alert => alert.status === filter);
  }, [alerts, filter]);

  // Event handler for "Mark as Read" (API-ready)
  const handleMarkAsRead = (alertId) => {
    console.log(`Marking alert ID as read: ${alertId}...`);
    // API call logic (e.g., api.alerts.markAsRead(alertId))
    
    // Update UI
    setAlerts(prevAlerts => 
      prevAlerts.map(alert =>
        alert.id === alertId ? { ...alert, status: 'Read' } : alert
      )
    );
  };

  // Handler for "Mark All as Read"
  const handleMarkAllAsRead = () => {
    console.log('Marking all as read...');
    setAlerts(prevAlerts =>
      prevAlerts.map(alert => ({ ...alert, status: 'Read' }))
    );
  };

  // Get styles based on alert type
  const getAlertStyles = (type) => {
    switch (type) {
      case 'warning':
        return { icon: FiAlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-900 bg-opacity-30' };
      case 'info':
        return { icon: FiBriefcase, color: 'text-blue-400', bg: 'bg-blue-900 bg-opacity-30' };
      default:
        return { icon: FiCheck, color: 'text-gray-400', bg: 'bg-gray-700' };
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      {/* === HEADER === */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Alert Management</h1>
        <button
          onClick={handleMarkAllAsRead}
          disabled={filteredAlerts.filter(a => a.status === 'Active').length === 0}
          className="flex items-center py-2 px-4 text-sm bg-blue-600 hover:bg-blue-700 rounded-md
                     disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          <FiCheck className="mr-2" />
          Mark All as Read
        </button>
      </header>

      {/* === FILTER BAR === */}
      <div className="mb-6 flex space-x-2">
        <FilterButton 
          label="Active" 
          count={alerts.filter(a => a.status === 'Active').length}
          isActive={filter === 'Active'}
          onClick={() => setFilter('Active')}
        />
        <FilterButton 
          label="Read" 
          isActive={filter === 'Read'}
          onClick={() => setFilter('Read')}
        />
        <FilterButton 
          label="All" 
          isActive={filter === 'All'}
          onClick={() => setFilter('All')}
        />
      </div>

      {/* === ALERTS LIST === */}
      <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        <div className="divide-y divide-gray-700">
          
          {/* Alternate Flow: AF2 (When no alerts) */}
          {filteredAlerts.length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <FiInbox className="w-16 h-16 mb-4" />
              <h3 className="text-xl font-semibold">No Alerts</h3>
              <p className="text-sm">You have no alerts in this category.</p>
            </div>
          )}

          {/* Basic Flow: Display list */}
          {filteredAlerts.map((alert) => {
            const styles = getAlertStyles(alert.type);
            const Icon = alert.icon || styles.icon;

            return (
              <div 
                key={alert.id}
                className={`flex items-center p-6 transition-colors
                            ${alert.status === 'Read' ? 'bg-gray-800 opacity-50' : styles.bg}
                            ${alert.status === 'Active' ? 'hover:bg-gray-700' : ''}`}
              >
                <div className={`mr-4 text-2xl ${alert.status === 'Read' ? 'text-gray-500' : styles.color}`}>
                  <Icon />
                </div>
                
                <div className="flex-1">
                  <p className={`font-medium ${alert.status === 'Read' ? 'text-gray-400' : 'text-white'}`}>
                    {alert.text}
                  </p>
                  <p className="text-sm text-gray-400">{alert.date}</p>
                </div>
                
                {/* Action Button */}
                {alert.status === 'Active' && (
                  <button
                    onClick={() => handleMarkAsRead(alert.id)}
                    className="ml-4 flex items-center py-2 px-3 text-xs bg-gray-600 hover:bg-gray-500 rounded-md"
                  >
                    <FiEye className="mr-1" />
                    Mark as Read
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// --- Reusable Filter Button Component ---
const FilterButton = ({ label, count, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`py-2 px-4 rounded-md text-sm font-medium
                ${isActive 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
  >
    {label}
    {/* Display count for the "Active" tab */}
    {count !== undefined && (
      <span className={`ml-2 px-2 py-0.5 rounded-full text-xs
                        ${isActive ? 'bg-white text-blue-600' : 'bg-gray-600 text-gray-200'}`}>
        {count}
      </span>
    )}
  </button>
);

export default AlertsPage;
import React from 'react';
import { AdminNavigation } from '../components/AdminNavigation';
import { AdminDashboard } from '../components/AdminDashboard';

const AdminPage = () => {
  return (
    <div className="flex">
      <AdminNavigation />
      <div className="flex-1 p-6">
        <AdminDashboard />
      </div>
    </div>
  );
};

export default AdminPage;
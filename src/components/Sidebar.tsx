import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white h-full">
      <nav className="p-4">
        <ul>
          <li><NavLink to="/dashboard" activeClassName="bg-gray-700">Dashboard</NavLink></li>
          <li><NavLink to="/settings" activeClassName="bg-gray-700">Settings</NavLink></li>
          <li><NavLink to="/feedback" activeClassName="bg-gray-700">Feedback</NavLink></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

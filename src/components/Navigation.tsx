import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav>
      <ul className="flex space-x-4">
        <li><NavLink to="/" activeClassName="underline">Home</NavLink></li>
        <li><NavLink to="/profile" activeClassName="underline">Profile</NavLink></li>
        <li><NavLink to="/comparisons" activeClassName="underline">Comparisons</NavLink></li>
        <li><NavLink to="/admin" activeClassName="underline">Admin</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;

import React from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

interface MenuItem {
  label: string;
  path: string;
  exact?: boolean;
}

interface MenuProps {
  items: MenuItem[];
  currentPath: string;
}

const Menu: React.FC<MenuProps> = ({ items, currentPath }) => {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-16">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            {/* Mobile menu button*/}
          </div>
          <div className="flex-1 flex items-center justify-center sm:items-stretch sm:justify-start">
            <div className="hidden sm:block sm:ml-6">
              <div className="flex space-x-4">
                {items.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={clsx(
                      'text-gray-900 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium',
                      item.exact ? currentPath === item.path : currentPath.startsWith(item.path)
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-300'
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Menu;

import React, { useState, ReactNode } from 'react';
import { Transition } from '@headlessui/react';

type DrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

export const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen} enter="transition ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="transition ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
      <div className="fixed inset-0 flex z-50">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        <div className="relative bg-white shadow-xl overflow-auto w-80">
          <button onClick={onClose} aria-label="Close drawer" className="absolute top-0 right-0 m-2 p-2">
            &times;
          </button>
          {children}
        </div>
      </div>
    </Transition>
  );
};

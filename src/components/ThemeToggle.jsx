import React, { useState, useEffect } from 'react';
import { BsSun, BsMoon } from 'react-icons/bs';

const ThemeToggle = ({ isDark, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className='flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200 font-medium text-sm'
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      type='button'
    >
      {isDark ? (
        <>
          <BsSun className='h-5 w-5' />
          <span>Light</span>
        </>
      ) : (
        <>
          <BsMoon className='h-5 w-5' />
          <span>Dark</span>
        </>
      )}
    </button>
  );
};

export default ThemeToggle;
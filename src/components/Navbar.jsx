import React from 'react'
import ThemeToggle from './ThemeToggle'

const Navbar = ({ isDark, toggleTheme }) => {
  return (
    < >
        <div className='flex bg-white dark:bg-gray-900 justify-center items-center pt-3 gap-40 top-0 w-full z-50 relative border-b dark:border-gray-700'>
            <div className='pb-3 pl-5'>
                <h1 className='text-gray-900 dark:text-white font-semibold h-10 w-10'>
                    <img className='rounded-full' src="https://png.pngtree.com/png-vector/20191027/ourmid/pngtree-marketing-statics-icon-for-your-design-websites-and-projects-png-image_1878240.jpg" alt="logo" />
                </h1>
            </div>
            <div className='w-full flex justify-between items-center px-3 border-b border-gray-200 dark:border-gray-700 pb-3'>
                <div className='flex gap-3'>
                    <h2 className='font-medium text-gray-900 dark:text-gray-100'>Scan</h2>
                    <p className='text-gray-600 dark:text-gray-400'>home</p>
                    <p className='text-gray-600 dark:text-gray-400'>/</p>
                    <p className='text-gray-600 dark:text-gray-400'>Private Assets / </p>
                    <p className='text-teal-500 dark:text-teal-400 font-medium'>New Scan</p>
                </div>

                <div className='flex gap-3 pr-3 items-center'>
                    <button className='bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-medium rounded outline-1 outline-gray-300 dark:outline-gray-600 px-3 py-1 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors'>Export Report</button>
                    <button className='bg-red-50 dark:bg-red-900/30 text-red-500 dark:text-red-400 font-medium rounded outline-1 outline-gray-300 dark:outline-gray-600 px-3 py-1 cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors'>Stop Scan</button>
                    <div className='ml-2 pl-3 border-l border-gray-200 dark:border-gray-700'>
                        <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Navbar
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { GoProjectSymlink } from "react-icons/go";
import { GoCodescanCheckmark } from "react-icons/go";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { IoNotifications } from "react-icons/io5";
import { MdOutlineSettingsSuggest } from "react-icons/md";
import { MdOutlineContactSupport } from "react-icons/md";

const Sidebar = () => {

    const location = useLocation();
    const currentPath = location.pathname;

    return (
        <>
            <div className='text-gray-600 dark:text-gray-400 border-r border-gray-200 dark:border-gray-700 overflow-hidden bg-white dark:bg-gray-800 w-64 h-screen pt-18'>
                <div className='flex flex-col gap-4 w-full p-5 pb-5 border-b-2 border-gray-200 dark:border-gray-700'>
                    
                    <h1 className={`cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors pl-8 p-1.5 py-2 font-medium rounded-4xl 
                    ${currentPath == "/dashboard" ? "bg-[#0A2427] text-[#1a4040] dark:text-[#0E9E9E] " : "text-gray-300"}
                    `}>
                        <div className='flex items-center gap-3'>
                            <span><MdOutlineDashboardCustomize /></span>
                            <Link to="/dashboard">Dashboard</Link>
                        </div>
                    </h1>

                    <h1 className='cursor-pointer text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors pl-8 p-1.5 py-2 font-medium'>
                        <div className='flex items-center gap-3'>
                            <span><GoProjectSymlink /></span>
                            <span>Projects</span>
                        </div>
                    </h1>

                    <h1 className={`cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors pl-8 p-1.5 py-2 font-medium rounded-4xl
                    ${currentPath == "/scan" ? "bg-[#0A2427] text-[#1a4040] dark:text-[#0E9E9E] " : "text-gray-300"}
                    `}>
                        <div className='flex items-center gap-3'>
                            <p><GoCodescanCheckmark /></p>
                            <Link to="/scan">Scans</Link>
                        </div>
                    </h1>

                    <h1 className='cursor-pointer text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors pl-8 p-1.5 py-2 font-medium'>
                        <div className='flex items-center gap-3'>
                            <p><RiCalendarScheduleLine /></p>
                            <p>Schedule</p>
                        </div>
                    </h1>

                </div>
                <div className='p-4 mt-auto flex flex-col gap-4'>
                    <h1 className='cursor-pointer text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors pl-8 p-1.5 py-2 font-medium'>
                        <div className='flex items-center gap-3'>
                            <p><IoNotifications /></p>
                            <p>Notifications</p>
                        </div>
                    </h1>
                    <h1 className='cursor-pointer text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors pl-8 p-1.5 py-2 font-medium'>
                        <div className='flex items-center gap-3'>
                            <p><MdOutlineSettingsSuggest /></p>
                            <p>Settings</p>
                        </div>
                    </h1>
                    <h1 className='cursor-pointer text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors pl-8 p-1.5 py-2 font-medium'>
                        <div className='flex items-center gap-3'>
                           <p><MdOutlineContactSupport /></p>
                            <p>Support</p>
                        </div>
                    </h1>
                </div>
            </div>
        </>
    )
}

export default Sidebar
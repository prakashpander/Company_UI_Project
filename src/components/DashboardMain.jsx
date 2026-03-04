import React from 'react'
import { FaBan } from "react-icons/fa";
import { IoIosWarning } from "react-icons/io";
import { FaSearchMinus } from "react-icons/fa";
import { TiArrowUp } from "react-icons/ti";
import { BsArrowDownShort } from "react-icons/bs";
import { orgInfoData, orgStatsData } from '../data/mockData';
import { LuRefreshCcw } from "react-icons/lu";

const DashboardMain = () => {

    let orgData = orgInfoData;
    let stateData = orgStatsData;
    

  return (
    <>
    <div className='flex flex-col mt-20 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 gap-10 w-full p-3 text-sm font-medium pl-5 pr-9'>

        {
            orgData.map((item , idx)=>(
            <div key={idx} className='flex justify-between mx-2 w-4xl'>

            <p className='text-gray-700 dark:text-gray-300'><span>Org:</span> {item.org}</p>
            <p className='text-gray-400 dark:text-gray-600'>|</p>
            <p className='text-gray-900 dark:text-gray-100'><span className='text-gray-700 dark:text-gray-400'>Owner</span> {item.owner}</p>
            <p className='text-gray-400 dark:text-gray-600'>|</p>
            <p className='text-gray-900 dark:text-gray-100'><span className='text-gray-700 dark:text-gray-400'>Total Scans:</span> {item.totalScans}</p>
            <p className='text-gray-400 dark:text-gray-600'>|</p>
            <p className='text-gray-900 dark:text-gray-100'><span className='text-gray-700 dark:text-gray-400'>Schedule:</span> {item.schedule}</p>
            <p className='text-gray-400 dark:text-gray-600'>|</p>
            <p className='text-gray-900 dark:text-gray-100'><span className='text-gray-700 dark:text-gray-400'>Rescan:</span> {item.rescan}</p>
            <p className='text-gray-400 dark:text-gray-600'>|</p>
            <p className='text-gray-900 dark:text-gray-100'><span className='text-gray-700 dark:text-gray-400'>Failed Scan:</span> {item.failedScan}</p>
            <div className='flex items-center gap-1'>
            <LuRefreshCcw className='text-teal-600 dark:text-teal-400'/>
            <p className='text-gray-900 dark:text-gray-100'>{item.lastUpdated}</p>
            </div>
           
        </div>
            ))
        }

       {
        stateData.map((item, idx)=>(
             <div key={idx} className='flex justify-between px-2 mr-0 pr-0'>

            <div>
                <div className='flex gap-3'>
                    <h1 className='text-gray-700 dark:text-gray-400'>Critical Severity</h1>
                    <p className='bg-red-100 dark:bg-red-900/40 text-red-500 dark:text-red-400 p-1.5 rounded-lg'><FaBan /></p>
                </div>
                <div className='flex items-center'>
                    <p className='pr-2 text-gray-900 dark:text-gray-100'>{item.Critical.count}</p>
                    <TiArrowUp className='text-red-500 dark:text-red-400'/>
                    <p className='text-xs text-red-500 dark:text-red-400'>{item.Critical.change}</p>
                </div>
            </div>

            <div>
                <div className='flex gap-3'>
                    <h1 className='text-gray-700 dark:text-gray-400'>High Severity</h1>
                    <p className='bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 p-1.5 rounded-lg'>
                        <IoIosWarning />
                    </p>
                </div>
                <div className='flex items-center'>
                    <p className='pr-2 text-gray-900 dark:text-gray-100'>{item.High.count}</p>
                    <TiArrowUp className='text-orange-600 dark:text-orange-400'/>
                    <p className='text-xs text-orange-600 dark:text-orange-400'>{item.High.change}</p>
                </div>
            </div>

            <div>
                <div className='flex gap-3'>
                    <h1 className='text-gray-700 dark:text-gray-400'>Medium Severity</h1>
                    <p className='bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400 p-1.5 rounded-lg'><IoIosWarning /></p>
                </div>
                <div className='flex items-center'>
                    <p className='pr-2 text-gray-900 dark:text-gray-100'>{item.Medium.count}</p>
                    <BsArrowDownShort className='text-yellow-600 dark:text-yellow-400'/>
                    <p className='text-xs text-yellow-600 dark:text-yellow-400'>{item.Medium.change}</p>
                </div>
            </div>

            <div>
                <div className='flex gap-3'>
                    <h1 className='text-gray-700 dark:text-gray-400'>Low Severity</h1>
                    <p className='bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 p-1.5 rounded-lg'><FaSearchMinus /></p>
                </div>
                <div className='flex items-center'>
                    <p className='pr-2 text-gray-900 dark:text-gray-100'>{item.Low.count}</p>
                    <TiArrowUp className='text-blue-600 dark:text-blue-400'/>
                    <p className='text-xs text-blue-600 dark:text-blue-400'>{item.Low.change}</p>
                </div>
            </div>

        </div>
        ))
       }

    </div>
    </>
  )
}

export default DashboardMain
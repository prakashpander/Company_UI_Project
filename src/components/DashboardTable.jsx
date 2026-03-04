import React, { useState } from 'react'
import { DashboardTableData } from '../data/mockData.js';
import { HiOutlineSearch, HiAdjustments } from 'react-icons/hi';
import { MdViewColumn } from 'react-icons/md';
import { AiOutlinePlus } from 'react-icons/ai';

const DashboardTable = () => {

  let tableData = DashboardTableData;
  const [searchQuery, setSearchQuery] = useState('');

  function getStatusColor(status) {
    switch (status) {
      case 'Completed': return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-700';
      case 'Scheduled': return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
      case 'Failed': return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 border-red-200 dark:border-red-700';
      default: return 'text-gray-400';
    }
  }

  function getSeverityColor(level) {
    switch (level) {
      case 'Critical': return 'bg-red-600 dark:bg-red-700/80';
      case 'High': return 'bg-orange-500 dark:bg-orange-600/80';
      case 'Medium': return 'bg-yellow-400 dark:bg-yellow-500/80';
      case 'Low': return 'bg-green-500 dark:bg-green-600/80';
      default: return 'bg-gray-400 dark:bg-gray-600/80';
    }
  }

  // Filtered data based on search query
  const filteredData = tableData.filter(data =>
    data.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    data.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className='h-screen fixed overflow-scroll w-dvw rounded mt-3 shadow text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 pb-50'>

        <div className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="relative w-xl">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HiOutlineSearch className="h-5 w-5 text-gray-400 dark:text-gray-500" />
            </div>
            <input
              type="text"
              placeholder="Search scans by name or type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 dark:focus:ring-teal-400 dark:focus:border-teal-400 sm:text-sm"
            />
          </div>

          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors sm:text-sm">
            <HiAdjustments className="h-5 w-5 rotate-90" />
            <span>Filter</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors sm:text-sm">
            <MdViewColumn className="h-5 w-5" />
            <span>Column</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 dark:bg-teal-700 text-white rounded-md hover:bg-teal-700 dark:hover:bg-teal-600 transition-colors sm:text-sm font-medium">
            <AiOutlinePlus className="h-5 w-5" />
            <span>New scan</span>
          </button>
        </div>

        <table className='divide-y divide-gray-200 dark:divide-gray-700 w-5xl'>
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-2 py-2 text-left text-sm font-medium text-gray-900 dark:text-gray-100">Scan Name</th>
              <th className="py-2 text-left text-sm font-medium text-gray-900 dark:text-gray-100">Type</th>
              <th className="px-10 py-2 text-left text-sm font-medium text-gray-900 dark:text-gray-100">Status</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-900 dark:text-gray-100">Progress</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-900 dark:text-gray-100">Vulnerabilities</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-900 dark:text-gray-100">Last Scan</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800'>

            {filteredData.length > 0 ? filteredData.map((data, idx) => (
              <tr key={idx} className='hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors'>
                <td className='px-2 py-2 text-left text-sm font-medium text-gray-900 dark:text-gray-100'>{data.name}</td>
                <td className='py-2 text-left text-sm font-medium text-gray-900 dark:text-gray-100'>{data.type}</td>
                <td className={`ml-9 pl-2 py-1 flex text-sm font-medium border rounded ${getStatusColor(data.status)}`}>{data.status}</td>
                <td className='px-4 py-2 ml-3'>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={data.progress > 20 ? `h-2 rounded-full bg-teal-500 dark:bg-teal-400` : `h-2 rounded-full bg-red-500 dark:bg-red-400`}
                      style={{ width: `${data.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">{data.progress}%</span>
                </td>
                <td className='flex gap-1 px-1 ml-3 py-2 text-left text-sm font-medium'>
                  <span className={`px-2 py-1 rounded text-white text-xs ${getSeverityColor("Critical")}`}>{data.vulnerabilities.Critical}</span>
                  <span className={`px-2 py-1 rounded text-white text-xs ${getSeverityColor("High")}`}>{data.vulnerabilities.High}</span>
                  <span className={`px-2 py-1 rounded text-white text-xs ${getSeverityColor("Low")}`}>{data.vulnerabilities.Low}</span>
                  <span className={`px-2 py-1 rounded text-white text-xs ${getSeverityColor("Medium")}`}>{data.vulnerabilities.Medium}</span>
                </td>
                <td className='px-6 py-2 text-left text-sm font-medium text-gray-900 dark:text-gray-100'>{data.lastScan}d ago</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" className='text-center py-4 text-gray-500 dark:text-gray-400'>No results found.</td>
              </tr>
            )}

          </tbody>
        </table>
      </div>
    </>
  )
}

export default DashboardTable
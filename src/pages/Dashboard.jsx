import React from 'react'
import DashboardMain from '../components/DashboardMain'
import DashboardTable from '../components/DashboardTable'
import Sidebar from '../components/sidebar'

const Dashboard = () => {
  return (
    <>
      <div className='flex bg-white dark:bg-gray-950'>
        <div>
          <Sidebar />
        </div>
        <div className='w-full bg-gray-50 dark:bg-gray-900 overflow-hidden'>
          <DashboardMain />
          <DashboardTable />
        </div>
      </div>
    </>
  )
}

export default Dashboard
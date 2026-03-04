import React from 'react'
import Sidebar from './sidebar'
import Dashboard from '../pages/Dashboard'
import ScanBar from '../pages/ScanBar'

const Layout = () => {
  return (
    <>
    <div className='flex w-full overflow-hidden bg-white dark:bg-gray-950'>
        <Dashboard />
    </div>

    </>
  )
}

export default Layout
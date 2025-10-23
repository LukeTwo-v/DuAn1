import React from 'react'
import { Outlet } from 'react-router'
import Sidebar from './Slidebar'
import Header from './Header'
import Footer from './Footer'

const LayoutAdmin =() => {
  return (
    <div>
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Header />
            <main className="flex-1 p-4">
              <Outlet />
            </main>
            <Footer />
          </div>
        </div>
      
      
    </div>
  )
}

export default LayoutAdmin
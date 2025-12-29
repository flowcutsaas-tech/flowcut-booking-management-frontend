import { useState } from 'react'
import Sidebar from '../components/common/Sidebar'
import Header from '../components/common/Header'

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">

      {/* الهيدر ثابت */}
      <Header onMenuClick={() => setSidebarOpen(true)} />

      {/* الصفحة بالكامل تُقسم إلى سايدبار + محتوى */}
      <div className="flex pt-16">   
        
        {/* السايدبار */}
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

        {/* المحتوى */}
        <main className="flex-1 p-1 md:p-6  md:ml-64">
          {children}
        </main>

      </div>

    </div>
  )
}

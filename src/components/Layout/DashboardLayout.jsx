import React, { useState } from 'react'
import { Offcanvas } from 'bootstrap'
import Sidebar from './Sidebar'
import TopNavbar from './TopNavbar'

const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false)
  const offcanvasRef = React.useRef(null)

  const openOffcanvas = () => {
    const el = offcanvasRef.current
    if (el) {
      const bsOffcanvas = Offcanvas.getOrCreateInstance(el)
      bsOffcanvas.show()
    }
  }

  const closeOffcanvas = () => {
    const el = offcanvasRef.current
    if (el) {
      const bsOffcanvas = Offcanvas.getOrCreateInstance(el)
      bsOffcanvas.hide()
    }
  }

  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      {/* Desktop sidebar */}
      <div className="d-none d-lg-block">
        <Sidebar collapsed={collapsed} />
      </div>

      {/* Mobile offcanvas sidebar */}
      <div
        className="offcanvas offcanvas-start d-lg-none"
        tabIndex="-1"
        ref={offcanvasRef}
        style={{ backgroundColor: '#14213d', width: 250 }}
      >
        <div className="offcanvas-header">
          <button type="button" className="btn-close btn-close-white" onClick={closeOffcanvas}></button>
        </div>
        <div className="offcanvas-body p-0">
          <Sidebar collapsed={false} isOffcanvas onNavigate={closeOffcanvas} />
        </div>
      </div>

      <div className="flex-grow-1 d-flex flex-column" style={{ minWidth: 0 }}>
        <TopNavbar onToggleSidebar={() => setCollapsed((c) => !c)} onOpenOffcanvas={openOffcanvas} />
        <main className="flex-grow-1 p-3 p-md-4">{children}</main>
      </div>
    </div>
  )
}

export default DashboardLayout

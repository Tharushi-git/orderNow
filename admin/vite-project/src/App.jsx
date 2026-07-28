import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import './index.css'
import { Routes, Route } from 'react-router-dom'
import Add from './pages/Add/Add'
import Delivery from './pages/Delivery/Delivery'
import Orders from './pages/Orders/Orders'
import List from './pages/List/List'

const App = () => {
  return (
    <div className="app-shell">
      <Navbar />
      <hr />
      <div className="app-content">
        <Sidebar />
        <main className="dashboard-main">
          <Routes>
          <Route path="/" element={<Add />} />
          <Route path="/add" element={<Add />} />
          <Route path="/list" element={<List />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
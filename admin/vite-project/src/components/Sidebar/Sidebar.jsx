import React from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h3>Management</h3>
      <div className="menu-items">
        <NavLink className={({ isActive }) => isActive ? 'menu-item active nav-link' : 'menu-item nav-link'} to="/add">
              <img src={assets.add_icon} alt="add" />
              <p>Add Items</p>
        </NavLink>
        <NavLink className={({isActive}) => isActive ? 'menu-item active nav-link' : 'menu-item nav-link'} to="/list">
          <img src={assets.list_icon} alt="list" />
          <p>List Items</p>
        </NavLink>
        <NavLink className={({ isActive }) => isActive ? 'menu-item active nav-link' : 'menu-item nav-link'} to="/orders">
          <img src={assets.order_icon} alt="orders" />
          <p>Orders</p>
        </NavLink>
        <NavLink className={({ isActive }) => isActive ? 'menu-item active nav-link' : 'menu-item nav-link'} to="/delivery">
          <img src={assets.parcel_icon} alt="delivery" />
          <p>Delivery</p>
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar
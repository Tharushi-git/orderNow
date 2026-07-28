import React, { useEffect, useState } from 'react';
import './Orders.css';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:8000/api/order/list');
      const apiOrders = response.data?.data || [];
      setOrders(Array.isArray(apiOrders) ? apiOrders : []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Could not load orders. Check backend server on port 8000.');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusClass = (status) => {
    const value = (status || '').toLowerCase();
    if (value.includes('deliver')) return 'status-badge delivered';
    if (value.includes('prepar')) return 'status-badge preparing';
    if (value.includes('out')) return 'status-badge out';
    return 'status-badge pending';
  };

  const getItemsText = (items = []) => {
    if (!Array.isArray(items) || !items.length) return 'No items listed';
    return items.map((item) => `${item.name} x${item.quantity}`).join(', ');
  };

  return (
    <div className='orders-page'>
      <ToastContainer position="top-right" autoClose={3000} theme="light" />

      <div className="orders-header">
        <h2>Customer Orders</h2>
        <button type="button" className="refresh-btn" onClick={fetchOrders}>
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="orders-note">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="orders-note">No orders found yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order, index) => (
            <div key={order._id || `${order.customerName}-${index}`} className="order-card">
              <div className="order-top">
                <div>
                  <h3>{order.customerName || 'Unknown Customer'}</h3>
                  <p>{order.customerPhone || 'No phone provided'}</p>
                </div>
                <span className={getStatusClass(order.status)}>{order.status || 'Pending'}</span>
              </div>

              <p className="order-address">{order.customerAddress || 'Address not provided'}</p>

              <p className="order-items">
                <strong>Items:</strong> {getItemsText(order.items)}
              </p>

              <div className="order-bottom">
                <span>Total</span>
                <strong>Rs. {Number(order.total || 0).toLocaleString()}</strong>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="orders-helper">Showing each order one-by-one person wise.</p>
    </div>
  );
};

export default Orders;
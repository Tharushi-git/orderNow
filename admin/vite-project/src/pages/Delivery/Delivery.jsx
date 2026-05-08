import React, { useState, useEffect } from 'react'
import './Delivery.css'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Delivery = () => {
  const [deliveries, setDeliveries] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedDelivery, setSelectedDelivery] = useState(null)

  const fetchDeliveries = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:8000/api/order/list')
      const allOrders = response.data?.data || []
      // Filter for orders that are out for delivery or pending
      const activeDeliveries = allOrders.filter(
        (order) =>
          order.status === 'Out for delivery' ||
          order.status === 'Pending' ||
          order.status === 'Preparing'
      )
      setDeliveries(activeDeliveries)
      if (activeDeliveries.length > 0) {
        setSelectedDelivery(activeDeliveries[0])
      }
    } catch (error) {
      console.error('Error fetching deliveries:', error)
      toast.error('Could not load deliveries. Check backend server on port 8000.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDeliveries()
  }, [])

  const getStatusClass = (status) => {
    const value = (status || '').toLowerCase()
    if (value.includes('deliver')) return 'status-pill delivered'
    if (value.includes('out')) return 'status-pill out'
    if (value.includes('prepar')) return 'status-pill preparing'
    return 'status-pill pending'
  }

  const updateDeliveryStatus = async (deliveryId, newStatus) => {
    try {
      toast.info(`Updating delivery status to ${newStatus}...`)
      // In a real app, you'd call a PATCH endpoint here
      // For now, just show the intent
      toast.success(`Delivery marked as ${newStatus}`)
      fetchDeliveries()
    } catch (error) {
      toast.error('Failed to update status')
    }
  }

  return (
    <div className="delivery-page">
      <ToastContainer position="top-right" autoClose={3000} theme="light" />

      <div className="delivery-header">
        <div>
          <h1>Delivery Management</h1>
          <p>Track and manage all active deliveries</p>
        </div>
        <button type="button" className="refresh-btn" onClick={fetchDeliveries}>
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="delivery-note">Loading deliveries...</p>
      ) : deliveries.length === 0 ? (
        <p className="delivery-note">No active deliveries at this time.</p>
      ) : (
        <div className="delivery-grid">
          <div className="delivery-list">
            <h2>Active Deliveries</h2>
            <div className="delivery-items">
              {deliveries.map((delivery) => (
                <div
                  key={delivery._id}
                  className={`delivery-item ${selectedDelivery?._id === delivery._id ? 'active' : ''}`}
                  onClick={() => setSelectedDelivery(delivery)}
                >
                  <div className="item-header">
                    <strong>{delivery.customerName}</strong>
                    <span className={getStatusClass(delivery.status)}>
                      {delivery.status}
                    </span>
                  </div>
                  <p className="item-phone">{delivery.customerPhone}</p>
                  <p className="item-address">{delivery.customerAddress}</p>
                </div>
              ))}
            </div>
          </div>

          {selectedDelivery && (
            <div className="delivery-detail">
              <h2>Delivery Details</h2>
              <div className="detail-section">
                <span className="label">Customer</span>
                <p className="value">{selectedDelivery.customerName}</p>
              </div>

              <div className="detail-section">
                <span className="label">Phone</span>
                <p className="value">{selectedDelivery.customerPhone}</p>
              </div>

              <div className="detail-section">
                <span className="label">Delivery Address</span>
                <p className="value">{selectedDelivery.customerAddress}</p>
              </div>

              <div className="detail-section">
                <span className="label">Items</span>
                <ul className="items-list">
                  {selectedDelivery.items?.map((item, idx) => (
                    <li key={idx}>
                      {item.name} x {item.quantity}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="detail-section">
                <span className="label">Total Amount</span>
                <p className="value amount">Rs. {selectedDelivery.total?.toLocaleString()}</p>
              </div>

              <div className="detail-section">
                <span className="label">Current Status</span>
                <p className={`value status ${getStatusClass(selectedDelivery.status).split(' ')[1]}`}>
                  {selectedDelivery.status}
                </p>
              </div>

              <div className="action-buttons">
                {selectedDelivery.status !== 'Out for delivery' && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => updateDeliveryStatus(selectedDelivery._id, 'Out for delivery')}
                  >
                    Mark Out for Delivery
                  </button>
                )}
                {selectedDelivery.status !== 'Delivered' && (
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={() => updateDeliveryStatus(selectedDelivery._id, 'Delivered')}
                  >
                    Mark as Delivered
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Delivery
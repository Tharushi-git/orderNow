import React from 'react'
import './placeOrder.css'
import { StoreContext } from '../../context/storeContext'

const PlaceOrder = () => {

  const { getTotalCartAmount } = React.useContext(StoreContext);
  const subtotal = getTotalCartAmount();
  const deliveryFee = subtotal > 0 ? 2.99 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className='place-order'>
      <form onSubmit={(event) => event.preventDefault()}>
        <div className="place-order-left">
          <p className="place-order-title"><h3>Delivery Information</h3></p>
          <div className="place-order-input">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>
          <div className="place-order-input">
            <input type="email" placeholder="Email" required />
            <input type="tel" placeholder="Phone Number" required />
          </div>
          <div className="place-order-input">
            <input type="text" placeholder="Street Address" required />
            <input type="text" placeholder="Apartment, suite, etc. (optional)" />
            <input type="number" placeholder="Zip Code" required />
          </div>
        </div>
      </form>

      <div className="order-notes">
        <p>Order Notes (optional)</p>
        <textarea placeholder="Add your notes here..." rows="4"></textarea>
        <div className="place-order-total">
          <p className='place-order-total-label'><h3>Cart Totals</h3></p>
          <div>
            <div className="place-order-total-item">
              <p>Subtotal: ${subtotal.toFixed(2)}</p>
            </div>
            <hr />
            <div className="place-order-total-item">
              <p>Delivery Fee: ${deliveryFee.toFixed(2)}</p>
            </div>
            <hr />
            <div className="place-order-total-item">
              <p className='place-order-total-amount'><h4>Total: ${total.toFixed(2)}</h4></p>
            </div>
            <hr />
          </div>
        </div>
        <button className="place-order-btn">PROCEED TO PAYMENT</button>
      </div>
    </div>
  )
}

export default PlaceOrder
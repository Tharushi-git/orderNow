import React from 'react'
import './cart.css'
import { StoreContext } from '../../context/storeContext'
import { useNavigate } from 'react-router-dom'

const Cart = () => {

    const { cartItems, food_list, removeFromCart } = React.useContext(StoreContext);
    const navigate = useNavigate();

    const ids = Object.keys(cartItems);

    const cartEntries = ids
      .map((id) => {
        const item = food_list.find((f) => String(f._id) === String(id));
        const qty = Number(cartItems[id]) || 0;
        return item && qty > 0 ? { id, item, qty } : null;
      })
      .filter(Boolean);

    const hasItems = cartEntries.length > 0;

    const subtotal = cartEntries.reduce((sum, entry) => {
        const price = Number(entry.item.price) || 0;
        return sum + price * entry.qty;
    }, 0);

    const deliveryFee = subtotal > 0 ? 2.99 : 0;

    const grandTotal = subtotal + deliveryFee;

  return (
    <div className='cart'>
      <div className='cart-items'>
        <div className="cart-items-title">
          <p>Item</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        {!hasItems && <p className="empty">Your cart is empty</p>}

        {cartEntries.map(({ id, item, qty }) => {
            return (
                <div className="cart-item" key={id}>
                    <div className="cart-item-img">
                        <img src={item.image || item.menu_image || item.food_image} alt={item.name} />
                    </div>
                    <p className="cart-item-title">{item.name}</p>
                    <p className="cart-item-price">${Number(item.price).toFixed(2)}</p>
                    <p className="cart-item-qty">{qty}</p>
                    <p className="cart-item-total">${(Number(item.price) * qty).toFixed(2)}</p>
                    <button className="cart-item-remove" onClick={() => removeFromCart(id)}>Remove</button>
                </div>
            )
        })}

      </div>
      <div className="cart-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${deliveryFee.toFixed(2)}</p>
            </div>
            <div className="cart-total-details total">
              <h3>Total</h3>
              <h3>${grandTotal.toFixed(2)}</h3>
            </div>
          </div>
          <button
            onClick={() => navigate('/place-order')}
            className="checkout-btn"
            disabled={!hasItems}
          >
            Proceed to Checkout
          </button>
          </div>
        <div className="cart-promocode">
          <p>If you have a promo code, enter it here:</p>
          <div className="cart-promo-input">
            <input type="text" placeholder="Promo Code" />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
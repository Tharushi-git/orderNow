import React from 'react'
import './cart.css'
import { StoreContext } from '../../context/storeContext'

const Cart = () => {

    const { cartItems, food_list, removeFromCart } = React.useContext(StoreContext);

    const ids = Object.keys(cartItems);

    const grandTotal = ids.reduce((sum, id) => {
        const item = food_list.find(f => String(f.id) === String(id));
        const price = item ? Number(item.price) || 0 : 0;
        return sum + price * cartItems[id];
    }, 0);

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

        {ids.length === 0 && <p className="empty">Your cart is empty</p>}

        {ids.map(id => {
            const item = food_list.find(f => String(f.id) === String(id));
            if (!item) return null;
            const qty = cartItems[id];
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

      <div className="cart-summary">
        <h3>Order Summary</h3>
        <p>Line items: {ids.length}</p>
        <p className="grand-total">Grand total: ${grandTotal.toFixed(2)}</p>
      </div>
    </div>
  )
}

export default Cart
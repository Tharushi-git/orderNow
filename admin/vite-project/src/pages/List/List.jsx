import React, { useState, useMemo } from 'react'
import './List.css'
import { foodCatalog } from './foodCatalog'
import { assets } from '../../assets/assets'
import axios from 'axios'

const List = () => {

    const url = 'http://localhost:8000'
    const [list, setList] = useState([]);

    const fetchList = async () => {
        const response = await fetch(`${url}/api/food/list`);

        if (response.formData.success) {
            setList(response.formData.data);
        } else {
            console.error('Failed to fetch food list');
        }
    };

    React.useEffect(() => {
        fetchList();
    }, []);

  const [foods, setFoods] = useState(
    foodCatalog.map(food => ({ ...food, quantity: 1 }))
  )
  const [searchTerm, setSearchTerm] = useState('')

  // Filter foods by search term
  const filteredFoods = useMemo(() => {
    return foods.filter(food =>
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [foods, searchTerm])

  const increaseQuantity = (id) => {
    setFoods(foods.map(food =>
      food._id === id ? { ...food, quantity: food.quantity + 1 } : food
    ))
  }

  const decreaseQuantity = (id) => {
    setFoods(foods.map(food =>
      food._id === id && food.quantity > 1
        ? { ...food, quantity: food.quantity - 1 }
        : food
    ))
  }

  const removeFood = (id) => {
    const response = axios.post(`${url}/api/food/remove`, { id });
    if (response.data.success) {
      alert('Food item removed successfully');
      setFoods(foods.filter(food => food._id !== id))
    }
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <h1>Food Items Inventory</h1>
        <p>Manage all food items with quantities and prices</p>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by food name or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        {searchTerm && (
          <button className="clear-btn" onClick={() => setSearchTerm('')}>
            Clear
          </button>
        )}
      </div>

      {/* Display count */}
      <div className="list-info">
        <span>Total Items: <strong>{filteredFoods.length}</strong></span>
      </div>

      {/* List of Foods */}
      {filteredFoods.length === 0 ? (
        <div className="empty-state">
          {foods.length === 0 
            ? 'No items available. All items have been removed.' 
            : 'No items match your search.'}
        </div>
      ) : (
        <div className="food-list">
          {filteredFoods.map(food => (
            <div key={food._id} className="food-item">
              <div className="food-image-container">
                <img src={food.image} alt={food.name} className="food-image" />
              </div>

              <div className="food-details">
                <h3>{food.name}</h3>
                <p className="description">{food.description}</p>
                <p className="category">Category: <strong>{food.category}</strong></p>
                <p className="price">Price: <strong>${food.price}</strong></p>
              </div>

              <div className="quantity-controls">
                <div className="quantity-display">
                  <span>Qty: </span>
                  <strong>{food.quantity}</strong>
                </div>

                <div className="control-buttons">
                  <button
                    className="btn decrease-btn"
                    onClick={() => decreaseQuantity(food._id)}
                    disabled={food.quantity <= 1}
                  >
                    −
                  </button>
                  <button
                    className="btn increase-btn"
                    onClick={() => increaseQuantity(food._id)}
                  >
                    +
                  </button>
                </div>

                <button
                  className="btn remove-btn"
                  onClick={() => removeFood(food._id)}
                >
                  Remove
                </button>
                <button
                    className="btn save-btn"
                    onClick={() => alert(`Saved ${food.name} with quantity ${food.quantity} and price $${food.price}`)  
                    }
                >
                    Save
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}


export default List
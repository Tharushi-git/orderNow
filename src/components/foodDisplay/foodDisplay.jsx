import React, { useContext } from 'react'
import './foodDisplay.css'
import { StoreContext } from '../../context/storeContext'
import FoodItem from '../foodItem/foodItem'

const FoodDisplay = ({ category }) => {

    const { food_list } = useContext(StoreContext)

  return (
    <div className='food-display' id='food-display'>
        <h2>Top dishes for you</h2>
        <div className='food-display-list'>
            {food_list
              .filter((item) => category === 'All' || category === item.category)
              .map((item) => (
                <FoodItem
                  key={item._id}
                  id={item._id}
                  name={item.name}
                  price={item.price}
                  description={item.description}
                  image={item.image}
                />
              ))}
        </div>
    </div>
  )
}

export default FoodDisplay
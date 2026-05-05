import React from 'react'
import './home.css'
import Header from '../../components/Navbar/header/header'
import ExploreMenu from '../../components/exploreMenu/exploreMenu'
import FoodDisplay from '../../components/foodDisplay/foodDisplay'

const Home = () => {

    const [category, setCategory] = React.useState("All");

  return (
    <div>
        <Header />
        <ExploreMenu category={category} setCategory={setCategory} />
        <FoodDisplay category={category} />
    </div>
  )
}

export default Home
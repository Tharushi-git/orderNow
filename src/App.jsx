import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/home'
import Card from './pages/cart/cart'
import PlaceOrder from './pages/placeOrder/placeOrder'
import AppDownload from './components/appDownload/appDownload'
import Footer from './components/footer/footer'
import LoginPopup from './components/loginPopup/loginPopup'

const App = () => {

  const [showLoginPopup, setShowLoginPopup] = React.useState(false);

  return (
    <>
    {showLoginPopup? <LoginPopup setShowLoginPopup={setShowLoginPopup} />:<></>}

    <div className='app'>
      <Navbar setShowLoginPopup={setShowLoginPopup} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Card />} />
        <Route path='/card' element={<Card />} />
        <Route path='/place-order' element={<PlaceOrder />} />
      </Routes>
    </div>
    <AppDownload />
    <Footer />
    </>
  )
}

export default App
import React from 'react'
import Logo from './assets/Facebook_Logo_2023-removebg-preview.png'

import Login from './components/login'

import './App.css'
const App = () => {
  return (
    <div>
      <img className="logo" src={Logo} alt="Facebook Logo" />
      <div className="parent">
      <img className="icon-card" src="https://static.xx.fbcdn.net/rsrc.php/y0/r/U45qBJmWVHU.webp" alt='Facebook Explore' />
      </div>
      <h1 className="explore-text" >Explore the things <br /> <span style={{ color: 'blue',fontWeight : 'bolder' }}>you love</span> .</h1>
      
      {/* vertical line */}
      <div className="v-line"></div>
      
      <div className="section-divider"></div>
      <Login />
      
    </div>
  )
}

export default App

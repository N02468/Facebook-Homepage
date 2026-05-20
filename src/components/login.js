import React, { useState } from 'react'
import Signup from "./Signup"

const Login = () => {

  const [showSignup, setShowSignup] = useState(false)

  return (
    <div>

      {
        showSignup ? (
          <Signup />
        ) : (

          <div className="login-container">

            <h1 className='login-title'>
              Log in to Facebook
            </h1>

            <div className="input-box">
              <input
                type="text"
                placeholder="Email address or mobile number"
              />
            </div>

            <div className="input-box">
              <input
                type="password"
                placeholder="Password"
              />
            </div>

            <button className='login-btn'>
              Login
            </button>

            <a
              href="/forgot-password"
              className="forgot-password"
            >
              Forgot Password?
            </a>

            <button
              className='create-btn'
              onClick={() => setShowSignup(true)}
            >
              Create New Account
            </button>

          </div>

        )
      }

    </div>
  )
}

export default Login
import React,{useState} from 'react'

const Signup = () => {
  const [showSignup, setShowSignup] = useState(false)
  return (
    <div>
      <div className="Signup-container">
      <div className="input-box">
        <input type="text" placeholder="Email address or mobile number" />
      </div>
      <div className="input-box">
        <input type="text" placeholder="First Name" />
      </div>
      <div className="input-box">
        <input type="text" placeholder="Sir Name" />
      </div>

      <div className="input-box">
        <input type="gender" placeholder= "Please select your gender" />
      </div>
      
      <div className="input-box">
        <input type="password" placeholder="Password" />
      </div>
      <button className='signup-btn'>Sign Up</button>
      <button className='back-btn' onClick={() => setShowSignup(false)}>Back to Login</button>
    </div>
    </div>

  )
}

export default Signup
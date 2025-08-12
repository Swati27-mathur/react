import React, { useState } from 'react'
import Signup from './Components/Signup'
import Login from './Components/Login'


const Register = () => {
    const [signupuser, setSignupUser] = useState([])

    const handleSignup = (users) => {
        setSignupUser([...signupuser, users])
    }
  return (
    <>
        <h1>Signup</h1>
        <Signup onSignup={handleSignup}/>

        <h1>Login</h1>
        <Login users = {signupuser}/>
    </>
  )
}

export default Register
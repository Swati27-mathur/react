// 2 signup input feild data send to login page using props
//  and when login data create then check the all login and error condition
import React, { useState } from 'react'

const Signup = ({onSignup}) => {
  const [email,setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) =>{
    e.preventDefault();
    onSignup({ email , password})
    console.log('Signup Successfully')
  }
  return (
    <form onSubmit={handleSubmit}>
        <input type= "email" placeholder='Email' value={email} onChange={(e)=> setEmail(e.target.value)}/>
        <input type= "password" placeholder='password' value={password} onChange={(e)=> setPassword(e.target.value)}/>
        <button type="submit">Signup</button>
    </form>
  )
}

export default Signup
import { useState } from "react"
import React from 'react'


const Login = ({users}) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = (e) => {
        e.preventDefault()
        const userlogin = users.find(user=> user.email === email)
        console.log(">>>>userlogin",userlogin)
        console.log(">>>users",users)
        if(!email || !password){
            console.log(" all fields are required")
        }
        else if (!userlogin){
            console.log("user not found")
        } else if (userlogin.password !== password){
            console.log('incorrect password')
        } else {
            console.log("login successfully")
        }
    }
  return (
    <form onSubmit={handleLogin}>
        <input type= "email" placeholder='Email' value={email} onChange={(e)=> setEmail(e.target.value)}/>
        <input type= "password" placeholder='password' value={password} onChange={(e)=> setPassword(e.target.value)}/>
        <button type="submit">Login</button>
    </form>
  )
}

export default Login
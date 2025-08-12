import React, { useState } from "react";

const Login = () => {
    const[email, setEmail] = useState('')
    const[password, setPassword] = useState('')
   
    const handleSubmit = (e) =>{
    e.preventDefault()
    const data = {
        email,password
    }
    console.log(data)
     const storedData = JSON.parse(localStorage.getItem('signupData'));
     console.log(storedData)
     if(!storedData){
        console.log("Signup first")
     }
       if (data.email === storedData.email && data.password === storedData.password) {
            console.log("Login successful!")
        } else {
            console.log("Invalid username or password.")
        }
    }
    const handleLogout = (e) => {
        localStorage.removeItem('signupData')
        console.log('Logout Successfully')
    }
  return (
    <div>
      <title>Signup Form</title>
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email Address:</label>
        <br />
        <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <br />
        <br />
        <label htmlFor="Password">Password:</label>
        <br />
        <input type="password" id="Password" name="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <br />
        <br />
        <button type="submit">Login</button>
        <button onClick={handleLogout}>LogOut</button>
      </form>
    </div>
  );
};

export default Login;

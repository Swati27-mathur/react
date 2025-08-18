import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Header from './Header'
import Counter from './Counter'
import Signup from './Signup'
import Login from './Login'
import Register from './register'
import Dropdown from './Dropdown'
import Card from './card'
import Dynamicdropdown from './Dynamicdropdown'
import Searching from './Searching'
import Sorting from './Sorting'
import Test from './Test'







const App = () => {
  //const user = 'Swati'
  //array of objects
   
//   const users = [{
//     name : 'Swati',
//     phNumber : '1234',
//     email: '1234@gmail',
//     address:'12345'
//   },
//   {
//     name : 'abc',
//     phNumber : '123498',
//     email: 'abc@gmail',
//     address:'1234577'
//   }
// ]
  return (
    <BrowserRouter>
   <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/counter' element={<Counter/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/dropdown' element={<Dropdown/>}/>
       <Route path='/card' element={<Card/>}/>
       <Route path='/dynamicdropdown' element={<Dynamicdropdown/>}/>
       <Route path= '/Searching' element= {<Searching/>}/>
       <Route path= '/Sorting' element = {<Sorting/>}/>
       <Route path= '/test' element = {<Test/>}/>
      </Routes>
    {/* <Footer/> */}
    </BrowserRouter>
    
  )
}

export default App
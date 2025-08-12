import React from 'react'
import Footer from './Footer';

const Footer = ({users}) => {
    console.log('>>footer',users)
  return (
    <>
        {/* {users.map((user,index)=>(
            <>
            <div>Footer {user.name} </div>
            <div>Footer {user.phNumber} </div>
            </>
        ))} */}
        <h1>Footer</h1>
        
    </>
    
  )
}

export default Footer
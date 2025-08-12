import React, { useState } from 'react'

const Dynamicdropdown = () => {
    const [country,setCountry] = useState("")
    const [state, setState] = useState("")
    const [city, setCity] = useState("")
     const data = {
    india: {
      states: {
        Maharashtra: ["Mumbai", "Pune", "Nagpur"],
        Karnataka: ["Bengaluru", "Mysuru", "Mangalore"],
        TamilNadu: ["Chennai", "Coimbatore", "Madurai"],
        Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
        Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
        WestBengal: ["Kolkata", "Siliguri", "Durgapur"],
        Punjab: ["Chandigarh", "Amritsar", "Ludhiana"],
        Haryana: ["Gurugram", "Faridabad", "Panipat"],
        Telangana: ["Hyderabad", "Warangal", "Nizamabad"],
        UttarPradesh: ["Lucknow", "Kanpur", "Agra"],
        Bihar: ["Patna", "Gaya", "Bhagalpur"],
        Odisha: ["Bhubaneswar", "Cuttack", "Rourkela"],
      },
    },
    usa: {
      states: {
        California: ["Los Angeles", "San Francisco", "San Diego"],
        NewYork: ["New York City", "Buffalo", "Rochester"],
      },
    },
    germany: {
      states: {
        Bavaria: ["Munich", "Nuremberg", "Augsburg"],
        Berlin: ["Berlin", "Potsdam", "Cottbus"],
      },
    },
  };

  let statevalue = []

  const countryvalue = Object.keys(data)


  

  const handleCountry = (e) => {
    setCountry(e.target.value)
  }

  const handleState = (e) => {
    setState(e.target.value)
  }

  const handlecity = (e) => {
    setCity(e.target.value)
  }
  return (
    <>
        <label>Country</label>
        <select value={country} onChange={handleCountry}>
        {countryvalue.map((country)=>(
            <option value= {country}>{country}</option>
        ))}
        </select>
    </>
    
  )
}

export default Dynamicdropdown
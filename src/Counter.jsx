import React, { useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)
  const [add, setAdd] = useState(1)
  const [multiply, setMultiply] = useState(1)
  const [modulus, setModulus] = useState(2)
  const [sub, setSub] = useState(2)
  
   const handleSubtract = () => {
    if (sub > 0) {
      setSub(sub - 1);
    }
  };

  const handleCount = () => {
    setCount(count + 1)
  }
  const handleAdd = () => {
    setAdd(add + 1)
  }

  const handleMultiply = () => {
    setMultiply(multiply * 2)
  }

  const handleModulus = () => {
    setModulus(modulus % 2)
  }

 

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Counter: {count}</h1>
      <h1>add: {add}</h1>
      <h1>Modulus: {modulus}</h1>
      <h1>Multiply: {multiply}</h1>
      <h1>Sub: {sub}</h1>
       <button onClick={handleCount}>Counter</button>
      <button onClick={handleAdd}>Add </button>
      <button onClick={handleMultiply}>Multiply</button>
      <button onClick={handleModulus}>Modulus</button>
      <button onClick={handleSubtract}>subtract</button>
    </div>
  )
}

export default Counter

import React, { useEffect, useState } from 'react'

const Sorting = () => {
     const [data, setData] = useState([])
     const [search, setSearch] = useState("")
     const [sortType, setSortType] = useState('')
     const [addToCart, setAddToCart] = useState("")
  
     useEffect(() => {
        const fetchData = async () => {
          const response = await fetch('https://dummyjson.com/recipes');
          const data = await response.json();
          console.log(data.recipes)
          setData(data.recipes)
        }
        fetchData()
        
      }, [])

      const mealTypes = [...new Set(data.flatMap(item => item.mealType))]
         console.log(mealTypes)

const seaching = data.filter(
      (item) =>
        item.cuisine.toLowerCase().includes(search.toLowerCase()) ||
        item.name.toLowerCase().includes(search.toLowerCase())
).sort((a,b)=>{
        if (sortType === 'asc'){
            return a.rating - b.rating
        } else if (sortType === "dsc"){
            return b.rating - a.rating
        }
})
 const handleCart = (Id) => {
    setAddToCart((item) => ({ ...item, [Id]: !item[Id] }));
  };
  return (
    <>
      <h1>data</h1>
      <div className=' flex'>
      {mealTypes.map(item=>(
        <h1 className='ml-5'>{item}</h1>
      ))}
      </div>
      <input
        type='text'
        placeholder='Search'
        value={search}
        onChange={(e)=> setSearch(e.target.value)}
      />

      <select value={sortType} onChange={(e)=> setSortType(e.target.value)}>
         <option value=''></option>
        <option value='asc'>Sort A-Z</option>
        <option value='dsc'>Sort Z-A</option>
      </select>
      {seaching.map(item=>(
        <div>
        <p>{item.name}</p>
        <p>{item.caloriesPerServing}</p>
        <p>{item.cuisine}</p>
        <img src={item.image} className=' w-20'/>
        
                  <button
                    type="button"
                    onClick={() => handleCart(item.id)}
                    className=" bg-indigo-900 text-amber-50 p-2 rounded-2xl"
                  >
                    {addToCart[item.id] ? "Remove from cart" : "Add to cart"}
                  </button>
                  </div>
     ))}
    </>
  );
};

export default Sorting

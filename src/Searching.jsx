import React, { useState, useEffect } from 'react'

const Searching = () => {
  const [data, setData] = useState([])
  const [search, setSearch] = useState('')
  const [sortType, setSortType] = useState('')



  useEffect(() => {
    const fetchData = async () => {
      // const res = await axios.get('https://dummyjson.com/products')
      // setData(res.data.products)
      // console.log(res.data.products)
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json();
      setData(data.products);
      console.log(data)
    }
    fetchData()
  }, [])
  return (
    <>
      <input
        text='text'
        placeholder='search'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={sortType} onChange={(e) => setSortType(e.target.value)}>
        <option value='asc'>low to high</option>
        <option value='dsc'>high to low</option>
        {/* <option>low to high</option>
       <option>low to high</option> */}
      </select>


      {data.map((product)=>(
      <div className="w-[250px] bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 mb-8">
        <img
          className="w-full h-48 object-contain"
          src={product.imageUrl}
          alt="Product"
        />

        <div className="p-4 space-y-2">
          <h2 className="text-base font-semibold text-gray-800">
            5
          </h2>
          <p className="text-gray-600 text-xs">
            Crafted with precision from sustainable wood, ideal for modern living
            spaces.
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-gray-900">$129</span>
            <button className="bg-indigo-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
      ))}
    </>
  )
}

export default Searching
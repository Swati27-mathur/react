import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Card = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");
  const [loading, setLoading] = useState(true);
  const [addtoCart, setAddToCart] = useState({});
  const [cart, setCart] = useState({});
  const [category, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("https://dummyjson.com/products");
      const result = res.data.products;
      setData(result);
      console.log(result);
      const unique = [...new Set(result.map((item) => item.category))];
      setCategory(unique);
      console.log(unique);
      localStorage.setItem("product", JSON.stringify(addtoCart));
      const addtocart = JSON.parse(localStorage.getItem("product"));
      console.log(addtocart)
      setLoading(false);
    };
    fetchData();
  }, []);

  useEffect(()=>{
        localStorage.setItem("product", JSON.stringify(addtoCart));
  },[addtoCart])

    useEffect(()=>{
      const addtocart = JSON.parse(localStorage.getItem("product"));
      console.log(addtocart)
      setAddToCart(addtocart)
  },[])

  const seachingAndSorting = data
    .filter((product) => 
     selectedCategory === "All"
      ? product
      : product.category === selectedCategory
    )
      
    .filter(
      (item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortType === "asc") {
        return a.price - b.price;
      } else if (sortType === "dsc") {
        return b.price - a.price;
      } else if (sortType === "a-z") {
        return a.title.localeCompare(b.title);
      } else if (sortType === "z-a") {
        return b.title.localeCompare(a.title);
      } else {
        return 0;
      }
    });

  const handleCart = (productId) => {
    setAddToCart((status) => ({ ...status, [productId]: !status[productId] }));
  };

 

  return (
    <>
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />



        <select value={sortType} onChange={(e) => setSortType(e.target.value)}>
          <option value="select">select filter</option>
          <option value="asc">low to high</option>
          <option value="dsc">high to low</option>
          <option value="a-z">A-Z</option>
          <option value="z-a">Z-A</option>
        </select>
      </div>
      <button className=" bg-orange-700 font-bold">
      {Object.keys(addtoCart).filter((key) => addtoCart[key]).length > 0 ? 
      (<h3>Add to cart 
      {Object.keys(addtoCart).filter((key) => addtoCart[key]).length}</h3>) : 
      (<h3>Add to cart </h3>)}
      </button>
      <div className="flex">
            {category.map((item) => (
              <button
                key={item}
                onClick={() => setSelectedCategory(item)}
                style={{
                  padding: "5px 10px",
                  background: selectedCategory === item ? "lightblue" : "white",
                }}
              >
                {item}
              </button>
            ))}
          </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
            {seachingAndSorting.map((product) => (
              <div key={product.id}>
                {product.images.length > 0 ? (
                  <img src={product.images} width="100" />
                ) : (
                  <p>No Image</p>
                )}
                <h1>Title:{product.title}</h1>
                <p>description: {product.description}</p>
                <p>{product.price}</p>
                <div key={product.id}>
                  <button
                    type="button"
                    onClick={() => handleCart(product.id)}
                    className=" bg-indigo-900 text-amber-50 p-2 rounded-2xl"
                  >
                    {addtoCart[product.id] ? "Remove from cart" : "Add to cart"}
                  </button>
                </div>
                {/* {Object.entries(product.dimensions).map(([key,value])=>(
            <p>{key}:{value}</p>
             ))} */}

                {/* {Object.entries(product.meta).map(([key,value])=>(
            <p>{key} : {value}</p>
            ))} */}
                {/* {product.reviews.map(review=>(
            <>
            <p>rating: {review.rating}</p>
            <p>Comment: {review.comment} </p>
            <p>reviewer : {review.reviewerName}</p>
            </>

            ))} */}
                {/* <h1>Tag</h1>
            {product.tags.map(tag=>(
            <>
            <p>{tag}</p>
            </>
         ))} */}
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default Card;

import React, { useState, useEffect } from "react";

const Test = () => {
  const [data, setData] = useState([]);
  const [addToCart, setAddToCart] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://dummyjson.com/recipes");
      const data = await response.json();
      console.log(data.recipes);
      setData(data.recipes);
    };
    fetchData();
  }, []);

 const addtocartLength= Object.keys(addToCart).filter((key) => addToCart[key])

  useEffect(()=>{
    localStorage.setItem("recepes", JSON.stringify(addToCart))
  },[addToCart])

  useEffect(()=>{
    const addtocart = JSON.parse(localStorage.getItem("recepes"))
    console.log(addtocart)
    setAddToCart(addtocart)
  },[])

  const mealTypes = [...new Set(data.flatMap((item) => item.mealType))];
  const handleCart = (id) => {
    setAddToCart((item) => ({ ...item, [id]: !item[id] }));
  };

  const selectCategory = data.filter((item) =>
    selectedCategory === "All" || item.mealType.includes(selectedCategory)
  )
  return (
    <div>
      <button className=" bg-orange-700 font-bold">
      {addtocartLength.length > 0 ? 
      (<h3>Add to cart {addtocartLength.length}</h3>) : 
      (<h3>Add to cart </h3>)}
      </button>
      {mealTypes.map((item) => (
        <button
          type="button"
          onClick={() => setSelectedCategory(item)}
          className="flex"
        >
          {item}
        </button>
      ))}

      {selectCategory.map((item) => (
        <>
          <p>{item.name}</p>
          <p>{item.cuisine}</p>
          <button type="button" onClick={() => handleCart(item.id)}>
            {addToCart[item.id] ? "Remove from cart" : "Add to cart"}
          </button>
        </>
      ))}
    </div>
  );
};

export default Test;

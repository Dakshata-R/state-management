import React from 'react'

const ProductList = ({cart,setCart}) => {
    const addItem = (price) => {
        //spread operator 
        setCart([...cart, price]);
    }

  return (
    <div>
        <h3>Product List</h3>
        <button onClick={()=> addItem(100)}>Add ₹100</button>
        <button onClick={()=> addItem(200)}>Add ₹200</button>
        <hr />
    </div>
  )
}

export default ProductList
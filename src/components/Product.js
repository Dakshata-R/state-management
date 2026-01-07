

import React from 'react'

const Product = (props) => {
    const incrcount=() =>{
        props.setCount(props.count+1);
    }
  return (
    <div>
        <h1>Product</h1>
        <button onClick={incrcount}>Increment Count </button>
        <hr/>
    </div>
  )
}

export default Product
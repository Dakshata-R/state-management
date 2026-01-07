

import React from 'react'

const CartSummary1 = (props) => {
  return (
    <div>
        <h1>Cart Summary</h1>
        <p>Count: {props.count}</p>
        <hr/>
        <hr/>
    </div>
  )
}

export default CartSummary1
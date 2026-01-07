import React from 'react'

const CartSummary2 = ({cart}) => {
    //0- initial value
    //sum- accumulator
    //price-current product price
    //reduce function-add items together
    const total=cart.reduce((sum,price)=>sum+price,0);
  return (
    <div>
        <h1>CartSummary2</h1>
        <p>{cart}</p>
        <p>Total: {total}</p>
        <hr/>
    </div>
  )
}

export default CartSummary2
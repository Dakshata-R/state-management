import React from 'react'

const NavBar = (props) => {
  return (
    <div>
        <h1>NavBar</h1>
        <p>Cart Count: {props.cartCount}</p>
        <hr/>
    </div>
  )
}

export default NavBar
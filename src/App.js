
import './App.css';
import Product from './components/Product';
import CartSummary1 from './components/CartSummary1';
import { useState } from 'react';
import NavBar from './components/NavBar';
import ProductList from './components/ProductList';
import CartSummary2 from './components/CartSummary2';

function App() {
  const [count, setCount] = useState(0);
  const [cart,setCart] = useState([]);
  return (
    <div className="App">
      <Product count={count} setCount={setCount} />
      <CartSummary1 count={count} />

      <NavBar cartCount={cart.length}/>
      <ProductList cart={cart} setCart={setCart}/>
      <CartSummary2 cart={cart}/>
    </div>
  );
}

export default App;

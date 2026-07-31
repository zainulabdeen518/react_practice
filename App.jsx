import { useState } from 'react'
import Navbar from './components/navbar'
import Hero from './components/hero'
import './App.css'
import productsData from './constants/productsdata'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import SearchBar from './components/SearchBar'

function App() {
  //live search 
  const [search, setSearch] = useState("");

  const filteredProducts = productsData.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );
//cart items 
 const [cartItems,setCartItems]=useState([]);
 function addToCart(product) {

  const existingProduct = cartItems.find(
    (item) => item.id === product.id
  );

  if (existingProduct) {

    const updatedCart = cartItems.map((item) => {
      if (item.id === product.id) {
        return {
          ...item,
          qty: item.qty + 1,
        };
      }

      return item;
    });

    setCartItems(updatedCart);

  } else {

    setCartItems([
      ...cartItems,
      {
        ...product,
        qty: 1,
      },
    ]);

  }
}

  const totalItems = cartItems.reduce((total, item) => {
  return total + item.qty;
}, 0);

  return(
   <>

    <Navbar cartCount={totalItems}/>
    <Hero/>
    <Cart cartItems={cartItems}/>
    <SearchBar 
      search={search}
      setSearch={setSearch}  
        />
    <ProductList
      products={filteredProducts}
      addToCart={addToCart}
      />
  
   
   
  </>
  )
}

export default App

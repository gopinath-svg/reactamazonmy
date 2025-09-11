import React, { createContext, useState } from 'react';
import Product from './Product';
import Cart from './Cart';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

export const cartContext = createContext();

function App() {
  const [cart, setCart] = useState([]);

  return (
    <cartContext.Provider value={{ cart, setCart }}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Product />} />
          <Route path='/Cart' element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </cartContext.Provider>
  );
}

export default App;

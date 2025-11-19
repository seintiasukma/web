// eslint-disable-next-line no-unused-vars
import { useState } from 'react';
import Router from './componen/Router';
import Navbar from './componen/Navbar';
import Cart from './componen/Cart';
// eslint-disable-next-line no-unused-vars
import { CartProvider, useCart} from 'react-use-cart';

export default function App() {
  return (
    <CartProvider>
      <Navbar/>
      <Cart></Cart>
      <main className='w-full'>
        <Router/>
      </main>
    </CartProvider>
  );
}
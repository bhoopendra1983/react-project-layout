import React from 'react'
import Navbar from './components/Navbar'
import ProductList from './pages/ProductsList'
import Cart from './pages/Cart'
import Chechkout from './pages/Chechkout'
import ProductDetail from './pages/ProductDetails'
import Footer from './components/Footer'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import './App.css';
import {ToastContainer, toast,Bounce} from 'react-toastify';
import ProductDetails from './pages/ProductDetails'

const App = () => {
  return (
    <>
    <Router>
      <ToastContainer
position="top-right"
autoClose={1500}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark"
transition={Bounce}
/>
      <div className="min-h-screen bg-gray-950 font-sans">
        <Navbar/>
      <Routes>
        <Route path="/" element={<ProductList />}/>
        <Route path="/product/:id" element={<ProductDetails />}/>
        <Route path="/cart" element={<Cart />}/>
        <Route path="/chechkout" element={<Chechkout />}/>
      </Routes>
      </div>
    
    </Router>
    
    </>

    
  );
};

export default App

import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import './App.css'
import HomePage from './landing_page/home/HomePage'
import SignUp from './landing_page/signup/signup.jsx'
import About from './landing_page/about/AboutPage.jsx'
import Product from './landing_page/products/productpage.jsx'
import Pricing from './landing_page/pricing/PricingPage.jsx'
import Support from './landing_page/support/SupportPage.jsx'
import Navbar from './landing_page/Navbar.jsx'
import Footer from './landing_page/Footer.jsx';
import Component from './landing_page/component.jsx';
import Login from "./landing_page/login/Logintemp.jsx"

function App() {

  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/about' element={<About />} />
        <Route path='/product' element={<Product />} />
        <Route path='/pricing' element={<Pricing />} />
        <Route path='/support' element={<Support />} />
        <Route path='*' element={<Component />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App

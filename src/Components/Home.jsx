import React from 'react'
import Navbar from './Hero';
import '../index.css'; 
import Herobg from './Herobg';
import Checks from './Checks';
import Picked from './Picked';
import Footer from './Footer';


export const Home = () => {
  return (
    <div>
    
    <Navbar/>
    <Herobg/>
    <Checks/>
    <Picked/>
    <Footer/>

    </div>
  )
}

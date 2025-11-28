import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Leadership from './components/Leadership';
import Membership from './components/Membership';
import Events from './components/Events';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './index.css';

export default function App(){
  const [menuOpen,setMenuOpen] = useState(false);

  useEffect(()=>{
    document.body.style.overflow = menuOpen ? 'hidden' : 'auto';
  },[menuOpen]);

  return (
    <div>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main style={{paddingTop:92}}>
        <Hero />
        <About />
        <Leadership />
        <Membership />
        <Events />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

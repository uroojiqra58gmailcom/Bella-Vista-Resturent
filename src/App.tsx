import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Reservations from './components/Reservations';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="App overflow-x-hidden w-full">
          <Header />
          <main className="overflow-x-hidden">
            <Hero />
            <About />
            <Menu />
            <Gallery />
            <Testimonials />
            <Reservations />
            <Contact />
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

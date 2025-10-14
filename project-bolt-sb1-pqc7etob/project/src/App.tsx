import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './utils/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import DiscordButton from './components/DiscordButton';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Trial from './pages/Trial';
import ChannelList from './pages/ChannelList';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-black">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/trial" element={<Trial />} />
            <Route path="/channels" element={<ChannelList />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
          <DiscordButton />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;

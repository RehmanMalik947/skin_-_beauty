import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import FacialTreatments from './pages/FacialTreatments';
import SkinCare from './pages/SkinCare';
import BodyMassage from './pages/BodyMassage';
import HairCare from './pages/HairCare';
import MakeupServices from './pages/MakeupServices';
import NailArt from './pages/NailArt';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/facial-treatments" element={<FacialTreatments />} />
            <Route path="/skin-care" element={<SkinCare />} />
            <Route path="/body-massage" element={<BodyMassage />} />
            <Route path="/hair-care" element={<HairCare />} />
            <Route path="/makeup-services" element={<MakeupServices />} />
            <Route path="/nail-art" element={<NailArt />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;


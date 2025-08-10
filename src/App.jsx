import React, { useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Explore from "./layout/Explore";
import Home from "./layout/Home";
import Log from "./register/Log";
import Fonctionalities from "./layout/Fonctionalities";
import ModePaiement from "./layout/ModePaiement";
import FAQ from "./layout/FAQ";
import Follow from "./layout/Follow";
import Footer from "./layout/Footer";

function App() {
  const ExploreRef = useRef(null);

  const scrollToExplore = () => {
    ExploreRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <>
            <Home scrollToExplore={scrollToExplore} />
            <div ref={ExploreRef}>
              <Explore />
              <Fonctionalities />
              <ModePaiement />
              <FAQ />
              <Follow />
              <Footer />
            </div>
          </>
        } />
        <Route path="/login" element={<Log />} />
        
      </Routes>
    </Router>
  );
}

export default App;

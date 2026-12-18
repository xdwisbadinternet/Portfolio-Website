import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Projects from './pages/Projects';
import Navbar from './components/Navbar';
import Footer from './components/Footer';


function Preloader() {
  const location = useLocation();

  useEffect(() => {
    const overlay = document.createElement('div');
    overlay.className = 'app-preloader';
    overlay.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: #000; display: flex; justify-content: center;
      align-items: center; z-index: 10000; transition: opacity 0.8s ease;
    `;

    const canvas = document.createElement('canvas');
    canvas.width = 300;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    overlay.appendChild(canvas);
    document.body.appendChild(overlay);

    const centerX = 150, centerY = 150;
    const rings = [
      { radius: 20, count: 8 },
      { radius: 35, count: 12 },
      { radius: 50, count: 16 },
      { radius: 65, count: 20 },
      { radius: 80, count: 24 },
    ];
    const duration = 2000;
    let startTime = null;
    let animId = null;
    let finished = false;

    const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

    function finish() {
      if (finished) return;
      finished = true;
      overlay.style.opacity = '0';
      setTimeout(() => {
        overlay.remove();
        const app = document.querySelector('.App');
        if (app) app.classList.add('loaded');
      }, 800);
    }

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const time = (timestamp - startTime) * 0.001;
      ctx.clearRect(0, 0, 300, 300);

      ctx.beginPath();
      ctx.arc(centerX, centerY, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.fill();

      rings.forEach((ring, ri) => {
        for (let i = 0; i < ring.count; i++) {
          const angle = (i / ring.count) * Math.PI * 2;
          const pulseTime = time * 2 - ri * 0.4;
          const radiusPulse = easeInOutSine((Math.sin(pulseTime) + 1) / 2) * 6 - 3;
          const x = centerX + Math.cos(angle) * (ring.radius + radiusPulse);
          const y = centerY + Math.sin(angle) * (ring.radius + radiusPulse);
          const opacity = 0.3 + easeInOutSine((Math.sin(pulseTime + i * 0.2) + 1) / 2) * 0.7;
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${opacity})`;
          ctx.fill();
        }
      });

      if (timestamp - startTime >= duration) {
        finish();
      } else {
        animId = requestAnimationFrame(animate);
      }
    }

    animId = requestAnimationFrame(animate);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (!finished) {
        // StrictMode remount: force-add .loaded so content is visible
        const app = document.querySelector('.App');
        if (app) app.classList.add('loaded');
      }
      overlay.remove();
    };
  }, [location.pathname]);

  return null;
}   

function App() {
  return (
    <Router>
      <div className="App">
        <Preloader />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;   
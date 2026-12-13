import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// Importing from the pages folder
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Projects from './pages/Projects';
// Importing from the components folder
import Navbar from './components/Navbar';
import Footer from './components/Footer';

class App extends React.Component {
  render() {
    return (
        <Router>
            <div className="App">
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
}

export default App;

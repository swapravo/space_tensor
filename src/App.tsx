
import Hero from './components/Hero';
import About from './components/About';
import Technology from './components/Technology';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Hero />
      <About />
      <Technology />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

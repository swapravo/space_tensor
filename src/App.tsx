import { useMemo } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Technology from './components/Technology';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Admin from './components/Admin';

function App() {
  const isAdminRoute = useMemo(() => {
    return window.location.pathname === '/admin_9f0b0a5c-1b4d-4f7c-9c3e-8b2e7d9c6a41';
  }, []);

  if (isAdminRoute) {
    return <Admin />;
  }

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

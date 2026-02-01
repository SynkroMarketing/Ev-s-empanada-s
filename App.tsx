
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import CateringForm from './components/CateringForm';
import About from './components/About';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Menu />
        <About />
        <CateringForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;

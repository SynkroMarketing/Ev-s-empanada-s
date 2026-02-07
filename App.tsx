import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import CateringForm from './components/CateringForm';
import About from './components/About';
import Footer from './components/Footer';
import ScrollProgressBar from './components/ScrollProgressBar';

const App: React.FC = () => {
  return (
    <LanguageProvider>
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden min-w-0 safe-area-padding">
      <ScrollProgressBar />
      <Header />
      <main className="flex-grow">
        <Hero />
        <Menu />
        <About />
        <CateringForm />
      </main>
      <Footer />
    </div>
    </LanguageProvider>
  );
};

export default App;

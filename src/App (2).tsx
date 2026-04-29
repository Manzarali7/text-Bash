import React from 'react';
import { Footer } from './components/Footer';
import RonaldShowcase from './components/ui/ronald-showcase';
import { AboutStoryCTA } from './components/AboutStoryCTA';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <RonaldShowcase />
      <AboutStoryCTA />
      <Footer />
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import Navbar from '../src/components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Services from './components/Services';
import Footer from './components/Footer';


const App = () => {

  const [lang, setLang] = useState('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className='bg-stone-100'>
        <Navbar
          lang={lang}
          setLang={setLang}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
        />
        <Hero
          lang={lang}
        />
        <Gallery
          lang={lang} />
        <Services
          lang={lang} />
        <Footer
          lang={lang} />
      </div>
    </>
  );
}

export default App;
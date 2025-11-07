import React, { useState } from 'react';
import './App.css';
import { Outlet } from 'react-router-dom';
import Navber from './components/Navber';
import Footer from './components/Footer';
import { ThemeContext } from './context/ThemeContext';
import { BlogSearchContext } from './context/BlogSearchContext';

const App = () => {
  const [theme, setTheme] = useState(false);
  return (
    <>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <BlogSearchContext>
          <Navber />
          <main className={`min-h-screen ${theme ? 'dark' : ''}`}>
            <Outlet />
          </main>
          <Footer />
        </BlogSearchContext>
      </ThemeContext.Provider>
    </>
  );
};

export default App;

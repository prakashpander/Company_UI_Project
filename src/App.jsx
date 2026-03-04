import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'
import Layout from './components/Layout'
import Login from './pages/Login'
import ScanBar from './components/sidebar'

export const ThemeContext = React.createContext();

function App() {
  const [isDark, setIsDark] = useState(() => {

    const saved = localStorage.getItem('theme');
    if (saved) {
      return saved === 'dark';
    }

    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    const htmlTag = document.querySelector('html');

    if (isDark) {
      root.classList.add('dark');
      if (htmlTag) htmlTag.classList.add('dark');
    } else {
      root.classList.remove('dark');
      if (htmlTag) htmlTag.classList.remove('dark');
    }

    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prevState => !prevState);
  };

  return (
    <>
      <Router>
        <div className='fixed w-full'>
          <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        </div>
        <Routes>

          <Route path='/' element={<Login />} />
          <Route path='/dashboard' element={<Layout />} />
          <Route path='/scan' element={<ScanBar />} />

        </Routes>
      </Router>

    </>
  )
}

export default App

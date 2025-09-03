import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import Header from './components/Header';

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  // Apply dark class to HTML element for global dark mode
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  return (
    <div className="bg-white dark:bg-[#121c1b] text-[#121c1b] dark:text-white pt-24 min-h-screen transition-colors duration-300">
      <Header isDarkMode={theme === 'dark'} toggleTheme={toggleTheme} />
      
      <main className="p-4 md:p-8">
        <HomePage />
      </main>
    </div>
  );
}

export default App;
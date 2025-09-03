import React, { useState } from 'react';
import SearchBox from './ui/SearchBox';
import DarkModeToggle from './ui/DarkModeToggle';
import AnimatedMenuIcon from './ui/AnimatedMenuIcon';
import SidePanel from './ui/SidePanel';

type HeaderProps = {
  isDarkMode: boolean;
  toggleTheme: () => void;
};

const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const headerClass = isDarkMode
    ? 'bg-[#2a3b39]/80 backdrop-blur-lg border-b border-white/10'
    : 'bg-[#2a3b39]';

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full p-4 z-50 grid grid-cols-[auto_1fr_auto] md:flex items-center md:justify-between transition-colors duration-300 ${headerClass}`}
      >
        <div className="flex items-center gap-4 justify-self-start">
          <div
            className="md:hidden cursor-pointer z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <AnimatedMenuIcon isOpen={isMenuOpen} />
          </div>

          <img
            src="https://firebasestorage.googleapis.com/v0/b/nisadas-mawatha.firebasestorage.app/o/webapp%2FNisadas%20Mawatha%20Logo.png?alt=media&token=bba44519-77de-48fb-a048-941625ac3e93"
            alt="Nisadas Mawatha Logo"
            className="h-10 w-auto hidden md:block"
          />
        </div>

        <div className="flex justify-center items-center">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/nisadas-mawatha.firebasestorage.app/o/webapp%2FNisadas%20Mawatha%20Logo.png?alt=media&token=bba44519-77de-48fb-a048-941625ac3e93"
            alt="Nisadas Mawatha Logo"
            className="h-10 w-auto md:hidden"
          />
          <div className="hidden md:flex flex-col items-center gap-2">
            <SearchBox />
            <ul className="flex items-center gap-8 text-white font-medium">
              <li>
                <a href="/" className="hover:text-gray-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Trending
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Writers
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex items-center gap-6 justify-self-end">
          <div className="hidden md:flex">
            <DarkModeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
          </div>
          <img
            src="https://firebasestorage.googleapis.com/v0/b/nisadas-mawatha.firebasestorage.app/o/webapp%2Ficons%2Fuser.png?alt=media&token=c43523c5-8040-4f3c-9041-78c734770996"
            alt="Profile Icon"
            className="w-8 h-8 rounded-full border border-white/50 cursor-pointer"
          />
        </div>
      </header>

      <SidePanel
        isOpen={isMenuOpen}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />
    </>
  );
};

export default Header;
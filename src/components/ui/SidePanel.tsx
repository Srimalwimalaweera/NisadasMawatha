import React from 'react';
import DarkModeToggle from './DarkModeToggle';

type SidePanelProps = {
  isOpen: boolean;
  isDarkMode: boolean;
  toggleTheme: () => void;
};

const SidePanel: React.FC<SidePanelProps> = ({
  isOpen,
  isDarkMode,
  toggleTheme,
}) => {
  return (
    <div
      className={`fixed top-0 left-0 h-full w-72 z-40 transform transition-transform duration-300 ease-in-out 
                 backdrop-blur-lg border-r border-white/20 rounded-tr-2xl rounded-br-2xl
                 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      style={{
        background: 'rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="h-full flex flex-col justify-between p-8">
        {/* Nav Links */}
        <ul className="flex flex-col items-start gap-6 text-white font-medium pt-16">
          <li>
            <a
              href="/"
              className="hover:text-gray-300 transition-colors text-xl"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="hover:text-gray-300 transition-colors text-xl"
            >
              Trending
            </a>
          </li>
          <li>
            <a
              href="#"
              className="hover:text-gray-300 transition-colors text-xl"
            >
              Categories
            </a>
          </li>
          <li>
            <a
              href="#"
              className="hover:text-gray-300 transition-colors text-xl"
            >
              Writers
            </a>
          </li>
        </ul>

        {/* Dark mode toggle */}
        <DarkModeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      </div>
    </div>
  );
};

export default SidePanel;
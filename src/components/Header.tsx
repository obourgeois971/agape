import React, { useState } from 'react';
import { Menu, X, Heart, User } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Header = ({ activeSection, setActiveSection }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleAuth = () => {
    setIsAuthenticated(!isAuthenticated);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    section: string
  ) => {
    e.preventDefault();
    setActiveSection(section);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Heart className="w-8 h-8 text-blue-600" fill="currentColor" />
              <Heart
                className="w-6 h-6 text-yellow-400 absolute top-1 left-1"
                fill="currentColor"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-blue-800">
                AGAPE HOUSE
              </span>
              <span className="text-xs text-blue-600 -mt-1">FOUNDATION</span>
            </div>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#accueil"
              onClick={(e) => handleNavClick(e, 'accueil')}
              className={`transition-colors font-medium cursor-pointer ${
                activeSection === 'accueil'
                  ? 'text-blue-600 font-bold'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Accueil
            </a>
            <a
              href="#mission"
              onClick={(e) => handleNavClick(e, 'mission')}
              className={`transition-colors font-medium cursor-pointer ${
                activeSection === 'mission'
                  ? 'text-blue-600 font-bold'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Notre Mission
            </a>
            <a
              href="#programmes"
              onClick={(e) => handleNavClick(e, 'programmes')}
              className={`transition-colors font-medium cursor-pointer ${
                activeSection === 'programmes'
                  ? 'text-blue-600 font-bold'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Programmes
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className={`transition-colors font-medium cursor-pointer ${
                activeSection === 'contact'
                  ? 'text-blue-600 font-bold'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Bouton d'authentification */}
          <div className="flex items-center space-x-4">
            <button
              onClick={handleAuth}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                isAuthenticated
                  ? 'bg-green-100 text-green-700 hover:bg-green-200'
                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105'
              }`}
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isAuthenticated ? 'Connecté' : 'Se connecter'}
              </span>
            </button>

            {/* Menu mobile */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white/95 backdrop-blur-md">
            <nav className="flex flex-col space-y-4">
              <a
                href="#accueil"
                className={`transition-colors font-medium px-2 py-1 cursor-pointer ${
                  activeSection === 'accueil'
                    ? 'text-blue-600 font-bold'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
                onClick={(e) => handleNavClick(e, 'accueil')}
              >
                Accueil
              </a>
              <a
                href="#mission"
                className={`transition-colors font-medium px-2 py-1 cursor-pointer ${
                  activeSection === 'mission'
                    ? 'text-blue-600 font-bold'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
                onClick={(e) => handleNavClick(e, 'mission')}
              >
                Notre Mission
              </a>
              <a
                href="#programmes"
                className={`transition-colors font-medium px-2 py-1 cursor-pointer ${
                  activeSection === 'programmes'
                    ? 'text-blue-600 font-bold'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
                onClick={(e) => handleNavClick(e, 'programmes')}
              >
                Programmes
              </a>
              <a
                href="#contact"
                className={`transition-colors font-medium px-2 py-1 cursor-pointer ${
                  activeSection === 'contact'
                    ? 'text-blue-600 font-bold'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
                onClick={(e) => handleNavClick(e, 'contact')}
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

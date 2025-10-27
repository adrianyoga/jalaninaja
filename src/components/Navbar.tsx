import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-yellow-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center font-bold text-gray-900 text-xl">
              JA
            </div>
            <div>
              <h1 className="text-xl font-bold text-yellow-400">JalaninAja</h1>
              <p className="text-xs text-gray-400">Infrastructure</p>
            </div>
          </div>

          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-yellow-400 transition-colors font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('tentang')} className="text-gray-300 hover:text-yellow-400 transition-colors font-medium">
              Tentang Kami
            </button>
            <button onClick={() => scrollToSection('layanan')} className="text-gray-300 hover:text-yellow-400 transition-colors font-medium">
              Layanan
            </button>
            <button onClick={() => scrollToSection('portofolio')} className="text-gray-300 hover:text-yellow-400 transition-colors font-medium">
              Portofolio
            </button>
            <button onClick={() => scrollToSection('kontak')} className="text-gray-300 hover:text-yellow-400 transition-colors font-medium">
              Kontak
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-yellow-400 p-2"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-yellow-500/20">
          <div className="px-4 py-4 space-y-4">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left text-gray-300 hover:text-yellow-400 transition-colors font-medium py-2">
              Home
            </button>
            <button onClick={() => scrollToSection('tentang')} className="block w-full text-left text-gray-300 hover:text-yellow-400 transition-colors font-medium py-2">
              Tentang Kami
            </button>
            <button onClick={() => scrollToSection('layanan')} className="block w-full text-left text-gray-300 hover:text-yellow-400 transition-colors font-medium py-2">
              Layanan
            </button>
            <button onClick={() => scrollToSection('portofolio')} className="block w-full text-left text-gray-300 hover:text-yellow-400 transition-colors font-medium py-2">
              Portofolio
            </button>
            <button onClick={() => scrollToSection('kontak')} className="block w-full text-left text-gray-300 hover:text-yellow-400 transition-colors font-medium py-2">
              Kontak
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

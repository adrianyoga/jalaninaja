import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center font-bold text-gray-900 text-xl">
                JA
              </div>
              <div>
                <h3 className="text-xl font-bold text-yellow-400">JalaninAja</h3>
                <p className="text-xs text-gray-400">Infrastructure</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              PT JalaninAja Infrastructure adalah kontraktor terpercaya yang berfokus pada pembangunan, perbaikan, dan pemeliharaan infrastruktur jalan berkualitas tinggi di seluruh Indonesia.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-yellow-400 hover:text-gray-900 transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-yellow-400 hover:text-gray-900 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-yellow-400 hover:text-gray-900 transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Menu</h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('home')} className="hover:text-yellow-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('tentang')} className="hover:text-yellow-400 transition-colors">
                  Tentang Kami
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('layanan')} className="hover:text-yellow-400 transition-colors">
                  Layanan
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('portofolio')} className="hover:text-yellow-400 transition-colors">
                  Portofolio
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('kontak')} className="hover:text-yellow-400 transition-colors">
                  Kontak
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="text-yellow-400 flex-shrink-0 mt-1" size={18} />
                <span className="text-sm">Jl. Infrastruktur Raya No. 123, Jakarta Selatan</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="text-yellow-400 flex-shrink-0 mt-1" size={18} />
                <span className="text-sm">+62 812-3456-7890</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="text-yellow-400 flex-shrink-0 mt-1" size={18} />
                <span className="text-sm">admin@jalaninaja.co.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              &copy; {currentYear} PT JalaninAja Infrastructure. Hak Cipta Dilindungi Undang-Undang.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-yellow-400 py-3">
        <p className="text-center text-gray-900 font-semibold text-sm">
          Percayakan Infrastruktur Jalan kepada Ahlinya — JalaninAja!
        </p>
      </div>
    </footer>
  );
}

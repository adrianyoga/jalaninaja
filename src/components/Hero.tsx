import { ArrowRight, CheckCircle } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI0ZCQjkwRCIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block">
              <span className="bg-yellow-400/10 text-yellow-400 px-4 py-2 rounded-full text-sm font-semibold border border-yellow-400/20">
                Kontraktor Infrastruktur Terpercaya
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Solusi Terbaik untuk{' '}
              <span className="text-yellow-400">Infrastruktur Jalan</span>{' '}
              yang Tangguh dan Berkualitas
            </h1>

            <p className="text-xl text-gray-300">
              Percayakan infrastruktur jalan kepada ahlinya — JalaninAja! Kami memberikan solusi konstruksi jalan yang profesional, tepat waktu, dan berkualitas tinggi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('kontak')}
                className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-all transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg shadow-yellow-400/30"
              >
                <span>Hubungi Kami</span>
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => scrollToSection('layanan')}
                className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 hover:text-gray-900 transition-all"
              >
                Lihat Layanan
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8">
              {[
                'Berpengalaman dalam proyek nasional & daerah',
                'Teknologi modern & material berkualitas',
                'SDM profesional dan bersertifikat',
                'Tepat waktu dan transparan'
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3 group">
                  <CheckCircle className="text-yellow-400 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" size={20} />
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Pembangunan Jalan"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-yellow-400 text-gray-900 p-6 rounded-xl shadow-xl max-w-xs">
              <p className="text-3xl font-bold">15+</p>
              <p className="text-sm font-semibold">Tahun Pengalaman</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-100 to-transparent"></div>
    </section>
  );
}

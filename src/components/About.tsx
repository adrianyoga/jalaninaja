import { Target, Compass, Building2 } from 'lucide-react';

export default function About() {
  return (
    <section id="tentang" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Tentang <span className="text-yellow-500">JalaninAja</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            PT JalaninAja Infrastructure adalah perusahaan kontraktor terpercaya yang berfokus pada pembangunan, perbaikan, dan pemeliharaan infrastruktur jalan di seluruh Indonesia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/1496373/pexels-photo-1496373.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Tim JalaninAja"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow border-l-4 border-yellow-400">
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-400 p-3 rounded-lg">
                  <Target className="text-gray-900" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Visi</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Menjadi kontraktor jalan terdepan yang memberikan solusi infrastruktur berkualitas dan berkelanjutan untuk kemajuan bangsa.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow border-l-4 border-yellow-400">
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-400 p-3 rounded-lg">
                  <Compass className="text-gray-900" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Misi</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-yellow-500 mr-2">•</span>
                      <span>Mengutamakan kualitas, keselamatan, dan kepuasan pelanggan</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-500 mr-2">•</span>
                      <span>Berinovasi menggunakan teknologi konstruksi modern</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-500 mr-2">•</span>
                      <span>Mendukung pengembangan infrastruktur daerah dan nasional</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
            <div className="bg-yellow-400 p-6 rounded-xl">
              <Building2 className="text-gray-900" size={48} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Pengalaman yang Terpercaya
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Dengan pengalaman lebih dari 15 tahun, kami telah menangani berbagai proyek pembangunan jalan dari skala kecil hingga proyek nasional. Kepercayaan klien adalah bukti komitmen kami terhadap kualitas dan profesionalisme.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 text-center">
              <div>
                <p className="text-4xl font-bold text-yellow-400">200+</p>
                <p className="text-gray-300 text-sm mt-1">Proyek Selesai</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-yellow-400">150+</p>
                <p className="text-gray-300 text-sm mt-1">Klien Puas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

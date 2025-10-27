import { MapPin, Calendar } from 'lucide-react';

const projects = [
  {
    title: 'Pembangunan Jalan Tol Akses',
    type: 'Pembangunan Jalan Baru',
    location: 'Jakarta - Bekasi',
    year: '2023',
    image: 'https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Pengaspalan Jalan Raya Utama',
    type: 'Pengaspalan & Betonisasi',
    location: 'Bandung, Jawa Barat',
    year: '2023',
    image: 'https://images.pexels.com/photos/2990644/pexels-photo-2990644.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Renovasi Jalan Provinsi',
    type: 'Perbaikan & Pemeliharaan',
    location: 'Surabaya, Jawa Timur',
    year: '2022',
    image: 'https://images.pexels.com/photos/1496373/pexels-photo-1496373.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Pembangunan Jalan Desa',
    type: 'Pembangunan Jalan Baru',
    location: 'Semarang, Jawa Tengah',
    year: '2022',
    image: 'https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Sistem Drainase Jalan Kota',
    type: 'Pembuatan Drainase',
    location: 'Yogyakarta',
    year: '2023',
    image: 'https://images.pexels.com/photos/1476880/pexels-photo-1476880.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Marka & Rambu Jalan Nasional',
    type: 'Marka Jalan & Pengamanan',
    location: 'Solo, Jawa Tengah',
    year: '2024',
    image: 'https://images.pexels.com/photos/3862618/pexels-photo-3862618.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function Portfolio() {
  return (
    <section id="portofolio" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Portofolio <span className="text-yellow-500">Proyek</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Lihat berbagai proyek infrastruktur jalan yang telah kami selesaikan dengan sukses di berbagai wilayah Indonesia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-70"></div>

                <div className="absolute top-4 right-4">
                  <span className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    {project.type}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-yellow-600 transition-colors">
                  {project.title}
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="text-yellow-500 mr-2 flex-shrink-0" size={18} />
                    <span className="text-sm">{project.location}</span>
                  </div>

                  <div className="flex items-center text-gray-600">
                    <Calendar className="text-yellow-500 mr-2 flex-shrink-0" size={18} />
                    <span className="text-sm">Tahun {project.year}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <button className="text-yellow-600 font-semibold text-sm hover:text-yellow-700 transition-colors flex items-center">
                    <span>Lihat Detail</span>
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 text-lg mb-6">
            Ingin melihat lebih banyak proyek kami?
          </p>
          <button className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-all shadow-lg hover:shadow-xl">
            Lihat Semua Proyek
          </button>
        </div>
      </div>
    </section>
  );
}

import { Construction, Wrench, Layers, Droplets, Shield } from 'lucide-react';

const services = [
  {
    icon: Construction,
    title: 'Pembangunan Jalan Baru',
    description: 'Konstruksi jalan baru dengan standar kualitas tinggi menggunakan material terbaik dan teknologi modern untuk daya tahan jangka panjang.',
    color: 'yellow'
  },
  {
    icon: Wrench,
    title: 'Perbaikan & Pemeliharaan Jalan',
    description: 'Layanan perbaikan dan pemeliharaan rutin untuk memastikan jalan tetap dalam kondisi optimal dan aman untuk digunakan.',
    color: 'yellow'
  },
  {
    icon: Layers,
    title: 'Pengaspalan & Betonisasi',
    description: 'Pengaspalan hotmix dan betonisasi jalan dengan metode terkini untuk hasil yang halus, rata, dan tahan lama.',
    color: 'yellow'
  },
  {
    icon: Droplets,
    title: 'Pembuatan Drainase Jalan',
    description: 'Perencanaan dan pembangunan sistem drainase yang efektif untuk mencegah genangan air dan kerusakan struktur jalan.',
    color: 'yellow'
  },
  {
    icon: Shield,
    title: 'Marka Jalan & Pengamanan',
    description: 'Pemasangan marka jalan, rambu-rambu, dan perlengkapan pengamanan jalan sesuai standar keselamatan lalu lintas.',
    color: 'yellow'
  }
];

export default function Services() {
  return (
    <section id="layanan" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Layanan <span className="text-yellow-500">Kami</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Kami menyediakan berbagai layanan konstruksi jalan yang lengkap dan profesional untuk memenuhi kebutuhan infrastruktur Anda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-gray-50 rounded-xl p-8 hover:bg-gradient-to-br hover:from-gray-900 hover:to-gray-800 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-gray-200"
              >
                <div className="bg-yellow-400 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="text-gray-900" size={32} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mb-4 transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-600 group-hover:text-gray-300 transition-colors leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center text-yellow-500 group-hover:text-yellow-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm">Pelajari Lebih Lanjut</span>
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-8 text-center shadow-xl">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Butuh Solusi Khusus untuk Proyek Anda?
          </h3>
          <p className="text-gray-800 text-lg mb-6 max-w-2xl mx-auto">
            Kami siap memberikan konsultasi dan solusi terbaik yang disesuaikan dengan kebutuhan proyek infrastruktur Anda.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('kontak');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-gray-900 text-yellow-400 px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all inline-flex items-center space-x-2 shadow-lg"
          >
            <span>Konsultasi Gratis</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

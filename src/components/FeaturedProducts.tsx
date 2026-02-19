import { motion } from 'motion/react';

const products = [
  {
    title: 'Ethiopian Yirgacheffe',
    description: 'Çiçeksi, parlak narenciye notaları, ipeksi gövde. Doğal işlem.',
    image: 'https://images.unsplash.com/photo-1624976874073-92c0c817b0b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMG1hY3JvfGVufDF8fHx8MTc3MDg0NzM1OHww&ixlib=rb-4.1.0&q=80&w=1080',
    badge: 'Açık Kavrum',
  },
  {
    title: 'Colombian Supremo',
    description: 'Zengin çikolata, karamel tatlılığı, dengeli asitlik. Yıkanmış işlem.',
    image: 'https://images.unsplash.com/photo-1550559256-32644b7a2993?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBicmV3aW5nJTIwcG91ciUyMG92ZXJ8ZW58MXx8fHwxNzcwODQwMTE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    badge: 'Orta Kavrum',
  },
  {
    title: 'Guatemala Antigua',
    description: 'Cesur, dumanlı bitiş, bitter çikolata ve baharat. Tam gövde.',
    image: 'https://images.unsplash.com/photo-1680381724318-c8ac9fe3a484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NzA3NzMxMjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    badge: 'Koyu Kavrum',
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#1a1816]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[#d4a574] tracking-[0.3em] uppercase text-sm font-medium mb-4">
            Öne Çıkan Kökenler
          </div>
          <h2>Bu Ayın Seçkileri</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative h-[400px] mb-6 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#d4a574] text-[#0f0e0c] text-xs font-medium tracking-wider uppercase">
                    {product.badge}
                  </span>
                </div>
              </div>
              
              <h3 className="text-2xl mb-3 group-hover:text-[#d4a574] transition-colors duration-300">
                {product.title}
              </h3>
              <p className="text-[#6b6660] leading-relaxed">
                {product.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
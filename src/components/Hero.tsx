import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1563902483976-838df753f4c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3ByZXNzbyUyMGJhcmlzdGElMjBjb2ZmZWUlMjBzaG9wfGVufDF8fHx8MTc3MDg0NzM1N3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Barista crafting coffee"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0f0e0c]" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6 text-[#d4a574] tracking-[0.3em] uppercase text-sm font-medium"
          >
            KORO Coffee
          </motion.div>
          
          <h1 className="mb-6 text-balance">
            Crafted for Slow Mornings.
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-xl text-[#b8b5b0] mb-12 max-w-2xl mx-auto"
          >
            Özenle seçilmiş tek köken kahveler, ustalıkla kavruluyor. 
            Her fincan bir hikaye anlatıyor: zanaat, özen ve topluluk.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={scrollToMenu}
              className="px-8 py-4 bg-[#d4a574] text-[#0f0e0c] hover:bg-[#c89666] transition-all duration-300 tracking-wide font-medium cursor-pointer"
            >
              Menüyü Görüntüle
            </button>
            <button
              onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border border-[#d4a574] text-[#d4a574] hover:bg-[#d4a574]/10 transition-all duration-300 tracking-wide font-medium cursor-pointer"
            >
              Rezervasyon Yap
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 1.2, duration: 0.8 },
            y: { repeat: Infinity, duration: 2, ease: 'easeInOut' }
          }}
          className="absolute bottom-12 flex flex-col items-center gap-2 cursor-pointer"
          onClick={scrollToMenu}
        >
          <span className="text-sm text-[#6b6660] tracking-widest uppercase">Kaydır</span>
          <ChevronDown className="w-5 h-5 text-[#d4a574]" />
        </motion.div>
      </div>
    </section>
  );
}
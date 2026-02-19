import { motion } from 'motion/react';
import { MapPin, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export function LocationHours() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#0f0e0c]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[400px] md:h-[500px] bg-[#1a1816] overflow-hidden"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-[#d4a574] mx-auto mb-4" />
                <p className="text-[#6b6660]">İnteraktif Harita</p>
              </div>
            </div>
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <div className="text-[#d4a574] tracking-[0.3em] uppercase text-sm font-medium mb-4">
                Bizi Ziyaret Edin
              </div>
              <h2 className="mb-6">Anınızı Bulun</h2>
            </div>

            {/* Location */}
            <div>
              <div className="flex items-start gap-3 mb-3">
                <MapPin className="w-5 h-5 text-[#d4a574] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl mb-2">Adres</h3>
                  <p className="text-[#b8b5b0]">
                    Moda Caddesi No: 142<br />
                    Kadıköy, İstanbul 34710<br />
                    Türkiye
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#d4a574] mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-xl mb-4">Çalışma Saatleri</h3>
                  <div className="space-y-2 text-[#b8b5b0]">
                    <div className="flex justify-between">
                      <span>Pazartesi - Cuma</span>
                      <span className="text-[#f5f5f3]">07:00 - 20:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cumartesi</span>
                      <span className="text-[#f5f5f3]">08:00 - 21:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pazar</span>
                      <span className="text-[#f5f5f3]">08:00 - 19:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="pt-6 border-t border-[#2a2622]">
              <h3 className="text-xl mb-4">Yolculuğumuzu Takip Edin</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 border border-[#2a2622] flex items-center justify-center hover:border-[#d4a574] hover:bg-[#d4a574]/10 transition-all duration-300 cursor-pointer"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 text-[#d4a574]" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 border border-[#2a2622] flex items-center justify-center hover:border-[#d4a574] hover:bg-[#d4a574]/10 transition-all duration-300 cursor-pointer"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 text-[#d4a574]" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 border border-[#2a2622] flex items-center justify-center hover:border-[#d4a574] hover:bg-[#d4a574]/10 transition-all duration-300 cursor-pointer"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5 text-[#d4a574]" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
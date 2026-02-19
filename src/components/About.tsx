import { motion } from 'motion/react';

export function About() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#0f0e0c]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[500px] md:h-[600px]"
          >
            <img
              src="https://images.unsplash.com/photo-1626376010399-a82e5ce6de37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjByb2FzdGluZyUyMGJlYW5zfGVufDF8fHx8MTc3MDg0NzM1N3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Coffee roasting"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="text-[#d4a574] tracking-[0.3em] uppercase text-sm font-medium">
              Hikayemiz
            </div>
            
            <h2 className="text-balance">
              Kahve Kültürüne Bir Aşk Mektubu
            </h2>
            
            <div className="space-y-4 text-[#b8b5b0]">
              <p>
                Şehrin kalbinde doğan KORO Coffee, basit bir inançtan yola çıktı: 
                kahve bir içecekten fazlasıdır—bir ritüel, bir duraklama anı, 
                daha büyük bir şeye bağlanmaktır.
              </p>
              
              <p>
                Etiyopya, Kolombiya ve Guatemala'daki çiftçilerle doğrudan çalışıyor, 
                sadece en iyi tek köken kahveleri tedarik ediyoruz. Her parti kendi tesisimizde 
                hassasiyetle kavrularak, her hasadın benzersiz terroir ve lezzet profilini 
                ortaya çıkarıyor.
              </p>
              
              <p>
                Mekanımız uzun sohbetler için tasarlandı—kahvemiz kadar akıcı konuşmaların 
                aktığı, her ziyaretin eve dönmek gibi hissettirdiği bir yer.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className="text-3xl md:text-4xl font-serif text-[#d4a574] mb-2">12+</div>
                <div className="text-sm text-[#6b6660] uppercase tracking-wider">Kahve Kökeni</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif text-[#d4a574] mb-2">100%</div>
                <div className="text-sm text-[#6b6660] uppercase tracking-wider">Adil Ticaret</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif text-[#d4a574] mb-2">2019</div>
                <div className="text-sm text-[#6b6660] uppercase tracking-wider">Kuruluş</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
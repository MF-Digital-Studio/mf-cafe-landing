import { useState } from 'react';
import { motion } from 'motion/react';

type Category = 'coffee' | 'signature' | 'desserts';

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

const menuData: Record<Category, MenuItem[]> = {
  coffee: [
    { name: 'Espresso', description: 'Tek köken, dönen seçim', price: '150' },
    { name: 'Flat White', description: 'Kadifemsi süt köpüğü, çift shot', price: '200' },
    { name: 'Pour Over', description: 'Sipariş üzerine demleniyor, köken seçiminiz', price: '220' },
    { name: 'Cappuccino', description: 'Klasik İtalyan tarzı, mükemmel dengeli', price: '180' },
    { name: 'Cold Brew', description: '18 saat demleme, yumuşak ve doğal tatlı', price: '200' },
    { name: 'Cortado', description: 'Eşit oranda espresso ve süt', price: '170' },
  ],
  signature: [
    { name: 'Honey Lavender Latte', description: 'Ev yapımı lavanta şurubu, yerel bal', price: '260' },
    { name: 'Cardamom Rose', description: 'Etiyopya kahvesi, kakule, gül suyu', price: '280' },
    { name: 'Maple Cinnamon Cold Foam', description: 'Baharatlı köpükle süslenmiş soğuk kahve', price: '260' },
    { name: 'Brown Butter Latte', description: 'Fındıksı, karamelize, keyifli', price: '280' },
  ],
  desserts: [
    { name: 'Almond Croissant', description: 'Her gün taze pişirilir, badem kreması dolgulu', price: '220' },
    { name: 'Cardamom Bun', description: 'İsveç usulü, ev yapımı', price: '200' },
    { name: 'Chocolate Brownie', description: 'Bitter çikolata, deniz tuzu', price: '240' },
    { name: 'Pistachio Financier', description: 'Fransız badem keki, antep fıstığı glazür', price: '220' },
  ],
};

const categories = [
  { id: 'coffee' as Category, label: 'Kahve' },
  { id: 'signature' as Category, label: 'Özel İçecekler' },
  { id: 'desserts' as Category, label: 'Tatlılar' },
];

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>('coffee');

  return (
    <section id="menu" className="py-24 md:py-32 px-6 bg-[#0f0e0c]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[#d4a574] tracking-[0.3em] uppercase text-sm font-medium mb-4">
            Menümüz
          </div>
          <h2>Özenle Hazırlanmış Seçkiler</h2>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-4 md:gap-8 mb-12 flex-wrap">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`pb-2 transition-all duration-300 text-sm md:text-base tracking-wide cursor-pointer ${
                activeCategory === category.id
                  ? 'text-[#d4a574] border-b-2 border-[#d4a574]'
                  : 'text-[#6b6660] hover:text-[#b8b5b0]'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid gap-6"
        >
          {menuData[activeCategory].map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="flex justify-between items-start gap-4 pb-6 border-b border-[#1a1816] hover:border-[#d4a574]/30 transition-colors duration-300">
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl mb-2 group-hover:text-[#d4a574] transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="text-sm md:text-base text-[#6b6660]">
                    {item.description}
                  </p>
                </div>
                <div className="text-xl md:text-2xl font-serif text-[#d4a574] whitespace-nowrap">
                  ₺{item.price}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
import { motion } from 'motion/react';
import Masonry from 'react-responsive-masonry';

const images = [
  {
    url: 'https://images.unsplash.com/photo-1682979391596-31b5380d8e13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwaW50ZXJpb3IlMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzcwODI5MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Coffee shop interior',
  },
  {
    url: 'https://images.unsplash.com/photo-1638202448050-bddae16dd9be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBwdWNjaW5vJTIwY29mZmVlJTIwY3VwfGVufDF8fHx8MTc3MDc4MjU2NHww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Cappuccino',
  },
  {
    url: 'https://images.unsplash.com/photo-1570470752239-78e3fe00c416?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xkJTIwYnJldyUyMGNvZmZlZSUyMGdsYXNzfGVufDF8fHx8MTc3MDc5NjM4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Cold brew',
  },
  {
    url: 'https://images.unsplash.com/photo-1680381724318-c8ac9fe3a484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NzA3NzMxMjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Latte art',
  },
  {
    url: 'https://images.unsplash.com/photo-1550559256-32644b7a2993?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBicmV3aW5nJTIwcG91ciUyMG92ZXJ8ZW58MXx8fHwxNzcwODQwMTE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Pour over',
  },
  {
    url: 'https://images.unsplash.com/photo-1563902483976-838df753f4c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3ByZXNzbyUyMGJhcmlzdGElMjBjb2ZmZWUlMjBzaG9wfGVufDF8fHx8MTc3MDg0NzM1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Barista at work',
  },
];

export function Gallery() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#0f0e0c]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[#d4a574] tracking-[0.3em] uppercase text-sm font-medium mb-4">
            Galeri
          </div>
          <h2>Anımsanmaya Değer Anlar</h2>
        </motion.div>

        <Masonry columnsCount={3} gutter="1.5rem">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer overflow-hidden relative"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </Masonry>
      </div>
    </section>
  );
}
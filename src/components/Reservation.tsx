import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Users } from 'lucide-react';

export function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reservation submitted:', formData);
    // Handle form submission
    alert('Teşekkürler! Rezervasyon talebiniz alındı. Kısa süre içinde e-posta ile onaylayacağız.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="reservation" className="py-24 md:py-32 px-6 bg-[#1a1816]">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[#d4a574] tracking-[0.3em] uppercase text-sm font-medium mb-4">
            Rezervasyon Yap
          </div>
          <h2>Bir Deneyim İçin Bize Katılın</h2>
          <p className="mt-4 text-[#6b6660] max-w-xl mx-auto">
            Sakin bir sabah veya arkadaşlarınızla bir akşam olsun, 
            sizi KORO Coffee'de ağırlamaktan mutluluk duyarız.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm text-[#b8b5b0] mb-2 tracking-wide">
                Ad Soyad
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0f0e0c] border border-[#2a2622] text-[#f5f5f3] focus:border-[#d4a574] focus:outline-none transition-colors duration-300"
                placeholder="Ahmet Yılmaz"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-[#b8b5b0] mb-2 tracking-wide">
                E-posta Adresi
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0f0e0c] border border-[#2a2622] text-[#f5f5f3] focus:border-[#d4a574] focus:outline-none transition-colors duration-300"
                placeholder="ahmet@ornek.com"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="date" className="block text-sm text-[#b8b5b0] mb-2 tracking-wide">
                <Calendar className="inline w-4 h-4 mr-2" />
                Tarih
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0f0e0c] border border-[#2a2622] text-[#f5f5f3] focus:border-[#d4a574] focus:outline-none transition-colors duration-300"
              />
            </div>

            <div>
              <label htmlFor="time" className="block text-sm text-[#b8b5b0] mb-2 tracking-wide">
                <Clock className="inline w-4 h-4 mr-2" />
                Saat
              </label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0f0e0c] border border-[#2a2622] text-[#f5f5f3] focus:border-[#d4a574] focus:outline-none transition-colors duration-300"
              />
            </div>

            <div>
              <label htmlFor="guests" className="block text-sm text-[#b8b5b0] mb-2 tracking-wide">
                <Users className="inline w-4 h-4 mr-2" />
                Kişi Sayısı
              </label>
              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0f0e0c] border border-[#2a2622] text-[#f5f5f3] focus:border-[#d4a574] focus:outline-none transition-colors duration-300"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={num}>
                    {num} Kişi
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#d4a574] text-[#0f0e0c] hover:bg-[#c89666] transition-all duration-300 tracking-wide font-medium text-lg cursor-pointer"
          >
            Rezervasyon Yap
          </button>
        </motion.form>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="py-12 px-6 bg-[#0a0908] border-t border-[#1a1816]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <div className="text-2xl font-serif text-[#d4a574] mb-2">KORO Coffee</div>
            <p className="text-sm text-[#6b6660]">Yavaş sabahlar için hazırlanmış.</p>
          </div>
          
          <div className="text-sm text-[#6b6660] text-center md:text-right">
            <p>&copy; 2026 KORO Coffee. Tüm hakları saklıdır.</p>
            <p className="mt-1">
              <a href="#" className="hover:text-[#d4a574] transition-colors">Gizlilik Politikası</a>
              {' • '}
              <a href="#" className="hover:text-[#d4a574] transition-colors">Kullanım Koşulları</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
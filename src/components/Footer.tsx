export function Footer() {
  return (
    <footer className="bg-[#070709] border-t border-white/10 py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Krono
          </span>
          <p className="text-xs text-[#8D929B]">
            2 Yıl Birebir Değişim Garantisi · İstanbul Donanım Stüdyosu
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#A3A8B4]">
          <a href="#tasarim" className="hover:text-white transition-colors">
            Tasarım
          </a>
          <a href="#hikaye" className="hover:text-white transition-colors">
            Sahne
          </a>
          <a href="#muhendislik" className="hover:text-white transition-colors">
            Mühendislik
          </a>
          <a href="#ergonomi" className="hover:text-white transition-colors">
            Ergonomi
          </a>
          <a href="#karsilastir" className="hover:text-white transition-colors">
            Karşılaştır
          </a>
          <span className="text-[#646872]">© 2026 Krono Donanım</span>
        </div>
      </div>
    </footer>
  );
}

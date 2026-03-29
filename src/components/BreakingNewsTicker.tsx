import { MOCK_NEWS } from '../data/mockNews';

export default function BreakingNewsTicker() {
  const breakingNews = MOCK_NEWS.slice(0, 5);

  return (
    <div className="bg-white border-b border-gray-100 py-3 overflow-hidden shadow-sm">
      <div className="g1-container flex items-center">
        <span className="bg-cristal-red text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-sm mr-4 flex items-center gap-2 shadow-sm">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          Última Hora
        </span>
        <div className="flex-1 overflow-hidden relative h-5">
          <div className="absolute inset-0 whitespace-nowrap animate-marquee hover:pause flex items-center">
            {breakingNews.map((news) => (
              <span key={news.id} className="inline-block mx-8 text-[11px] font-black text-gray-700 hover:text-cristal-red cursor-pointer transition-colors uppercase tracking-widest">
                <span className="text-cristal-blue mr-2">/</span>
                {news.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

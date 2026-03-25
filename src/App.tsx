import { useState, useMemo, useEffect } from 'react';
import { Search, Calendar, Film, Heart, Info, ChevronRight, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Movie, Month } from './types';
import { INITIAL_MOVIES } from './constants';

export default function App() {
  const [movies] = useState<Movie[]>(INITIAL_MOVIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<Month | 'All'>('All');
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('watchlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const months: Month[] = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          movie.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()));
      
      if (selectedMonth === 'All') return matchesSearch;
      
      const movieMonth = new Date(movie.releaseDate).toLocaleString('default', { month: 'long' });
      return matchesSearch && movieMonth === selectedMonth;
    }).sort((a, b) => new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime());
  }, [movies, searchQuery, selectedMonth]);

  const toggleWatchlist = (id: string) => {
    setWatchlist(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-orange-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
              <Film className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold tracking-tighter italic">CINETRACK <span className="text-orange-500">2026</span></h1>
          </div>

          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
            <input
              type="text"
              placeholder="Search movies or genres..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-orange-500/50 transition-colors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
            <button 
              className="flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white transition-colors"
              onClick={() => setSelectedMonth('All')}
            >
              <Heart size={18} className={watchlist.length > 0 ? "text-orange-500 fill-orange-500" : ""} />
              Watchlist ({watchlist.length})
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="mb-12 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex items-center gap-2 min-w-max">
            <button
              onClick={() => setSelectedMonth('All')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                selectedMonth === 'All' 
                ? 'bg-white text-black' 
                : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              All Releases
            </button>
            {months.map(month => (
              <button
                key={month}
                onClick={() => setSelectedMonth(month)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedMonth === month 
                  ? 'bg-orange-600 text-white' 
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {month}
              </button>
            ))}
          </div>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredMovies.map((movie) => (
              <motion.div
                layout
                key={movie.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-orange-500/30 transition-all"
              >
                <div className="aspect-[2/3] overflow-hidden relative">
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWatchlist(movie.id);
                    }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-orange-600 transition-colors z-10"
                  >
                    <Heart 
                      size={18} 
                      className={watchlist.includes(movie.id) ? "fill-white text-white" : "text-white"} 
                    />
                  </button>

                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex flex-wrap gap-1 mb-2">
                      {movie.genre.slice(0, 2).map(g => (
                        <span key={g} className="text-[10px] uppercase tracking-wider font-bold bg-orange-600 px-2 py-0.5 rounded">
                          {g}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold leading-tight group-hover:text-orange-400 transition-colors">
                      {movie.title}
                    </h3>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <Calendar size={14} />
                    <span>{new Date(movie.releaseDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <p className="text-white/40 text-xs line-clamp-2 italic">
                    {movie.synopsis}
                  </p>
                  <button 
                    onClick={() => setSelectedMovie(movie)}
                    className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    Details <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredMovies.length === 0 && (
          <div className="text-center py-20">
            <Info size={48} className="mx-auto text-white/20 mb-4" />
            <h3 className="text-xl font-medium text-white/60">No movies found for this selection</h3>
            <p className="text-white/40 mt-2">Try adjusting your search or filters</p>
          </div>
        )}
      </main>

      {/* Movie Detail Modal */}
      <AnimatePresence>
        {selectedMovie && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMovie(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-[#141414] rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <button
                onClick={() => setSelectedMovie(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-2/5 aspect-[2/3] md:aspect-auto">
                  <img
                    src={selectedMovie.posterUrl}
                    alt={selectedMovie.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="w-full md:w-3/5 p-8 md:p-12 space-y-6">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {selectedMovie.genre.map(g => (
                        <span key={g} className="text-xs uppercase tracking-widest font-bold text-orange-500">
                          {g}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-none mb-2">
                      {selectedMovie.title.toUpperCase()}
                    </h2>
                    <p className="text-xl text-white/60 font-medium italic">
                      Releasing {new Date(selectedMovie.releaseDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-white/40">Synopsis</h4>
                    <p className="text-white/80 leading-relaxed text-lg">
                      {selectedMovie.synopsis}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-white/40">Director</h4>
                      <p className="font-medium">{selectedMovie.director}</p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-white/40">Cast</h4>
                      <p className="font-medium text-sm leading-snug">{selectedMovie.cast.join(', ')}</p>
                    </div>
                  </div>

                  <div className="pt-6 flex gap-4">
                    <button
                      onClick={() => toggleWatchlist(selectedMovie.id)}
                      className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                        watchlist.includes(selectedMovie.id)
                        ? 'bg-white text-black hover:bg-white/90'
                        : 'bg-orange-600 text-white hover:bg-orange-700'
                      }`}
                    >
                      <Heart size={20} className={watchlist.includes(selectedMovie.id) ? "fill-black" : ""} />
                      {watchlist.includes(selectedMovie.id) ? 'In Watchlist' : 'Add to Watchlist'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-white/10 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <Film size={20} />
            <span className="text-sm font-bold tracking-widest italic">CINETRACK 2026</span>
          </div>
          <p className="text-white/40 text-xs">
            © 2026 CineTrack. All movie data and images are for demonstration purposes.
          </p>
          <div className="flex gap-6 text-white/40 text-xs uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-orange-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

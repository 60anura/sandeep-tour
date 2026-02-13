
import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { TOURS_DATA } from '../constants';
import TourCard from '../components/TourCard';
import { Search, MapPin, Compass } from 'lucide-react';

const Tours: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Effect to sync URL search params with local state
  useEffect(() => {
    const q = searchParams.get('search');
    if (q) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  const categories = ['All', 'Nature', 'Beach', 'Adventure', 'Cultural'];

  const filteredTours = useMemo(() => {
    return TOURS_DATA.filter(tour => {
      const matchesFilter = filter === 'All' || tour.category === filter;
      const matchesSearch = tour.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            tour.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <div className="relative min-h-screen pt-32 pb-24">
      {/* Background Blue Shade - Top Right Corner */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[1000px] h-[800px] -translate-y-1/4 translate-x-1">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-blue-400/50 to-transparent rounded-full blur-2xl opacity-80"></div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-200/40 to-blue-400/50 rounded-full blur-3xl"></div>
        </div>
      </div>
	  
      <div className="container mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-6 text-blue-600 animate-bounce">
            <Compass size={32} />
          </div>
          <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-sm block mb-4">Exploration</span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 font-playfair mb-8 leading-tight">
            Our Tour <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Packages</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed">
            From the misty mountains of the hill country to the sun-kissed golden beaches, discover our handpicked collection of private experiences tailored to your dreams.
          </p>
        </div>
          
        {/* Controls */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            {/* Search */}
            <div className="relative flex-grow w-full md:w-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by destination or activity..."
                className="w-full pl-12 pr-6 py-4 bg-white rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            {/* Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-0.5 w-full md:w-auto scrollbar-hide">
              <div className="flex bg-white p-2.5 rounded-2xl border border-slate-200 shadow-sm">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                      filter === cat 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map(tour => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[3rem] shadow-sm border border-slate-100">
            <div className="bg-slate-100 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="h-10 w-10 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No results found</h3>
            <p className="text-slate-500 max-w-sm mx-auto">
              We couldn't find any tours matching your current search or filters. Try adjusting them!
            </p>
            <button 
              onClick={() => {setFilter('All'); setSearchQuery('');}}
              className="mt-8 text-blue-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tours;

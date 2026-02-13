import React from 'react';
import { Star, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Tour } from '../types';

interface TourCardProps {
  tour: Tour;
}

const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={tour.image}
          alt={`Thumbnail for ${tour.title}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          width="400"
          height="300"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600 uppercase tracking-wider">
          {tour.category}
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs font-medium">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          {tour.rating} ({tour.reviews})
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
          <MapPin className="h-4 w-4" />
          {tour.location}
        </div>
        <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">
          {tour.title}
        </h3>
        <p className="text-slate-600 text-sm line-clamp-2 mb-6 flex-grow">
          {tour.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-medium">Starting from</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-slate-900">${tour.price}</span>
              <span className="text-xs text-slate-500">/ person</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-500 text-sm font-semibold">
            <Clock className="h-4 w-4" />
            {tour.duration}
          </div>
        </div>

        <Link
          to={`/tours/${tour.id}`}
          className="mt-6 flex items-center justify-center gap-2 w-full py-3 bg-slate-50 hover:bg-blue-600 hover:text-white text-slate-900 rounded-xl font-bold transition-all"
        >
          View Details <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};

export default TourCard;
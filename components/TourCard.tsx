import React, { useState } from 'react';
import { Star, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Tour } from '../types';

interface TourCardProps {
  tour: Tour;
}

const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // We assume a standard naming convention where optimized versions exist in the /img/ directory
  // or a CDN that handles transformations via query params.
  const baseImg = tour.image;
  const webpImg = baseImg.replace(/\.(png|jpg|jpeg)$/, '.webp');
  
  // Responsive srcset implementation
  // In a real production environment, these paths would point to resized assets
  const srcSet = `
    ${baseImg} 400w,
    ${baseImg} 800w,
    ${baseImg} 1200w
  `.trim();

  const webpSrcSet = `
    ${webpImg} 400w,
    ${webpImg} 800w,
    ${webpImg} 1200w
  `.trim();

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full">
      {/* Optimized Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {/* Placeholder: Blurred Shimmer Effect */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 animate-pulse" />
        )}
        
        <picture>
          {/* Priority 1: WebP for modern browsers */}
          <source 
            srcSet={webpSrcSet} 
            type="image/webp" 
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Fallback & Responsive JPEG/PNG */}
          <img
            src={baseImg}
            srcSet={srcSet}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            alt={tour.title}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
              isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-lg'
            }`}
            width="400"
            height="300"
          />
        </picture>

        {/* Floating Badges */}
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black text-blue-600 uppercase tracking-widest shadow-sm">
            {tour.category}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 z-10">
          <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-[10px] font-black border border-white/10">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            {tour.rating} <span className="opacity-60">({tour.reviews})</span>
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-3">
          <MapPin className="h-3.5 w-3.5 text-blue-600" />
          {tour.location}
        </div>
        <h3 className="text-xl font-black mb-3 text-slate-900 group-hover:text-blue-600 transition-colors leading-tight font-playfair">
          {tour.title}
        </h3>
        <p className="text-slate-500 text-sm line-clamp-2 mb-6 flex-grow leading-relaxed">
          {tour.description}
        </p>

        <div className="flex items-center justify-between pt-5 border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Starts at</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black text-slate-900">${tour.price}</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase">/ pp</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg text-slate-600 text-xs font-black">
            <Clock className="h-3.5 w-3.5 text-blue-600" />
            {tour.duration}
          </div>
        </div>

        <Link
          to={`/tours/${tour.id}`}
          className="mt-6 flex items-center justify-center gap-2 w-full py-4 bg-slate-900 text-white rounded-xl font-black text-sm transition-all hover:bg-blue-600 shadow-lg active:scale-[0.98]"
        >
          View Full Itinerary <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};

export default TourCard;
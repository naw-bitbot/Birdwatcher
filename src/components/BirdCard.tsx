import React from 'react';
import { Bird } from '../data/birds';
import { HelpCircle, Utensils, Home, Ruler, Loader2, Feather, Leaf } from 'lucide-react';

export default function BirdCard({ bird }: { key?: string | number, bird: Bird }) {
  return (
    <div className="flip-card w-full aspect-[3/4] sm:aspect-[4/5] cursor-pointer group">
      <div className="flip-card-inner w-full h-full relative rounded-3xl shadow-sm hover:shadow-xl">
        
        {/* Front */}
        <div className="flip-card-front absolute w-full h-full rounded-3xl overflow-hidden bg-white border border-sand-200 flex flex-col">
          <div className="h-[55%] overflow-hidden relative bg-sand-100 flex items-center justify-center">
              <img 
                src={bird.imageUrl || undefined} 
                alt={bird.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-sage-600">
              {bird.size}
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-sage-600 mb-1">{bird.name}</h3>
            <p className="text-sm font-medium italic text-sage-400 mb-2">{bird.scientificName}</p>
            <p className="text-sm text-gray-600 line-clamp-3">{bird.description}</p>
          </div>
        </div>

        {/* Back */}
        <div className="flip-card-back absolute w-full h-full rounded-3xl overflow-hidden bg-sage-50 border border-sage-200 flex flex-col p-6">
          <h3 className="text-xl sm:text-2xl font-bold text-sage-600 mb-4 pb-4 border-b border-sage-200">Help {bird.name}s Thrive</h3>
          
          <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <div>
              <div className="flex items-center gap-2 text-sage-500 font-semibold mb-1">
                <Utensils size={18} />
                Diet
              </div>
              <p className="text-sm text-gray-700">{bird.food}</p>
            </div>
            
            <div>
              <div className="flex items-center gap-2 text-sage-500 font-semibold mb-1">
                <Home size={18} />
                Habitat
              </div>
              <p className="text-sm text-gray-700">{bird.habitat}</p>
            </div>

            {bird.nesting && (
              <div>
                <div className="flex items-center gap-2 text-sage-500 font-semibold mb-1">
                  <Feather size={18} />
                  Nesting
                </div>
                <p className="text-sm text-gray-700">{bird.nesting}</p>
              </div>
            )}

            {bird.conservation && (
              <div>
                <div className="flex items-center gap-2 text-emerald-600 font-semibold mb-1">
                  <Leaf size={18} />
                  Conservation
                </div>
                <p className="text-sm text-gray-700">{bird.conservation}</p>
              </div>
            )}

            <div className="bg-white p-4 rounded-xl border border-sage-100 shadow-sm mt-4">
              <div className="flex items-center gap-2 text-sage-600 font-bold mb-2">
                <HelpCircle size={18} />
                Pro Tip
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{bird.tips}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

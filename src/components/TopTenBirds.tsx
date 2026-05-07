import React, { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { COMMON_BIRDS } from '../data/birds';
import { BIRD_IMAGES } from '../data/birdImages';
import { Trophy } from 'lucide-react';
import BirdImage from './BirdImage';

interface Sighting {
  birdName: string;
  count: number;
}

interface BirdStat {
  name: string;
  totalSightings: number;
  imageUrl: string;
}

export default function TopTenBirds() {
  const [stats, setStats] = useState<BirdStat[]>([]);

  useEffect(() => {
    // Dynamically listen to all sightings to calculate top 10
    const q = query(collection(db, 'sightings'), where("count", ">", 0));
    
    const unsub = onSnapshot(q, (snapshot) => {
      const countsMap: Record<string, number> = {};
      
      snapshot.forEach((doc) => {
        const data = doc.data() as Sighting;
        if (!countsMap[data.birdName]) countsMap[data.birdName] = 0;
        countsMap[data.birdName] += data.count;
      });

      const aggregated: BirdStat[] = Object.keys(countsMap).map(name => {
        // Find existing image, or check dictionary, or use generic fallback
        const knownBird = COMMON_BIRDS.find(b => b.name.toLowerCase() === name.toLowerCase());
        
        // Let's do a case-insensitive search in BIRD_IMAGES
        const exactMatchKey = Object.keys(BIRD_IMAGES).find(k => k.toLowerCase() === name.toLowerCase());
        const dynamicImage = exactMatchKey ? BIRD_IMAGES[exactMatchKey] : null;

        return {
          name,
          totalSightings: countsMap[name],
          imageUrl: knownBird?.imageUrl || dynamicImage || "https://base-prod.rspb-prod.magnolia-platform.com/dam/jcr:4b92d211-1356-40e3-a6d3-4196d8894a58/starling.jpg"
        };
      });

      // Sort descending and take top 10
      aggregated.sort((a, b) => b.totalSightings - a.totalSightings);
      setStats(aggregated.slice(0, 10));

    }, (error) => {
      const errInfo = {
        error: error instanceof Error ? error.message : String(error),
        authInfo: { userId: null },
        operationType: 'list',
        path: 'sightings'
      };
      console.error('Firestore Error: ', JSON.stringify(errInfo));
    });

    return () => unsub();
  }, []);

  if (stats.length === 0) {
    return (
      <div className="text-center p-12 bg-white rounded-3xl border border-sand-200 shadow-sm">
        <p className="text-gray-500 font-medium">No sightings reported yet. Be the first!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sand-200 shadow-xl shadow-sage-200/20 max-w-4xl mx-auto">
      <div className="flex items-center justify-center gap-3 mb-8">
        <Trophy className="text-amber-500" size={32} />
        <h3 className="text-3xl font-bold text-sage-600 text-center">Top 10 Sighted Birds</h3>
      </div>
      
      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div key={stat.name} className="flex items-center bg-sage-50 rounded-2xl p-4 sm:p-5 transition hover:bg-sage-100/50">
            <div className="flex-shrink-0 w-8 flex justify-center">
              <span className={`font-bold text-xl ${index < 3 ? 'text-amber-500' : 'text-sage-400'}`}>
                #{index + 1}
              </span>
            </div>
            
            <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl overflow-hidden ml-4 flex-shrink-0 shadow-sm relative">
              <BirdImage 
                birdId={stat.name.toLowerCase().replace(/ /g, '-')}
                birdName={stat.name}
                fallbackUrl={stat.imageUrl}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </div>
            
            <div className="ml-6 flex-1">
              <h4 className="text-xl font-bold text-sage-600 mb-1">{stat.name}</h4>
            </div>
            
            <div className="text-right ml-4">
              <div className="text-3xl font-bold text-sage-500">{stat.totalSightings}</div>
              <div className="text-xs uppercase tracking-wider font-semibold text-sage-400">Sightings</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

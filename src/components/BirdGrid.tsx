import React from 'react';
import BirdCard from './BirdCard';
import { Bird } from '../data/birds';
import { useInView } from 'react-intersection-observer';

function LazyBirdCard({ bird }: { key?: React.Key; bird: Bird }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: '200px 0px', // Load nicely before it scrolls into view
  });

  return (
    <div ref={ref} className="w-full aspect-[3/4] sm:aspect-[4/5] flex justify-center">
      {inView ? (
        <BirdCard bird={bird} />
      ) : (
        <div className="w-full h-full rounded-3xl bg-sand-100 animate-pulse border border-sand-200"></div>
      )}
    </div>
  );
}

export default function BirdGrid({ birds }: { birds: Bird[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto py-12">
      {birds.map((bird) => (
        <LazyBirdCard key={bird.id} bird={bird} />
      ))}
    </div>
  );
}

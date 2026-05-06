import React from 'react';

export default function BirdImage({ birdId, birdName, className, fallbackUrl }: { birdId: string, birdName: string, className?: string, fallbackUrl?: string }) {
  return (
    <img 
      src={fallbackUrl || undefined} 
      alt={birdName}
      className={className}
      referrerPolicy="no-referrer"
    />
  );
}

'use client';

import React, { useEffect, useState } from 'react';

const LoadingStars = () => {
  const [stars, setStars] = useState<
    {
      id: number;
      top: string;
      left: string;
      size: number;
      delay: string;
    }[]
  >([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 2 + 1,
        delay: `${Math.random() * 3}s`,
      }));
      setStars(newStars);
    };
    generateStars();
  }, []);

  return (
    <div className="relative h-64 w-full overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
            <p className="z-10 text-lg font-medium text-foreground">Analyzing the cosmos...</p>
        </div>
        {stars.map((star) => (
            <div
            key={star.id}
            className="twinkle-star"
            style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
            }}
            />
        ))}
    </div>
  );
};

export default LoadingStars;

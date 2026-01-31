'use client';

import React, { useEffect, useState } from 'react';

const StarryBackground = () => {
  const [stars, setStars] = useState<
    {
      id: number;
      top: string;
      left: string;
      size: number;
      delay: string;
      duration: string;
    }[]
  >([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars = Array.from({ length: 150 }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 1.5 + 0.5,
        delay: `${Math.random() * 10}s`,
        duration: `${Math.random() * 10 + 5}s`,
      }));
      setStars(newStars);
    };
    generateStars();
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 bottom-0 -z-10">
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
                animationDuration: star.duration,
            }}
            />
        ))}
    </div>
  );
};

export default StarryBackground;

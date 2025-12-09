import React, { useEffect, useState, useMemo } from 'react';

const Background: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Calculate normalized position from center of screen to create parallax offset
      const { innerWidth, innerHeight } = window;
      const x = (event.clientX - innerWidth / 2);
      const y = (event.clientY - innerHeight / 2);
      // We don't update state on every frame to avoid excessive re-renders,
      // but standard React state update is usually fine for simple mouse moves.
      // For hyper-optimization we'd use ref and requestAnimationFrame, but this is sufficient.
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const starLayers = useMemo(() => {
    const generateStars = (count: number, sizeRange: [number, number], opacityRange: [number, number]) => {
      const stars = [];
      for (let i = 0; i < count; i++) {
        const size = Math.random() * (sizeRange[1] - sizeRange[0]) + sizeRange[0];
        stars.push({
          id: i,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          opacity: Math.random() * (opacityRange[1] - opacityRange[0]) + opacityRange[0],
          size: size,
        });
      }
      return stars;
    };

    return {
      // Dust: Many small, blurry stars in the background
      dust: generateStars(100, [1, 2], [0.1, 0.4]),
      // Medium: Standard stars
      medium: generateStars(60, [2, 3], [0.4, 0.8]),
      // Bright: Larger, glowing stars in the foreground
      bright: generateStars(25, [3, 4], [0.7, 1]),
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#020617] pointer-events-none">
      {/* 
        LAYER 0: Deep Atmospheric Nebula 
        These are large, blurred radial gradients that drift slowly to give a "magical space" vibe.
      */}
      <div className="absolute inset-0 z-0">
         <div 
            className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-purple-900/20 blur-[120px] animate-nebula" 
         />
         <div 
            className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-900/15 blur-[100px] animate-nebula" 
            style={{ animationDelay: '-5s' }}
         />
         <div 
            className="absolute top-[40%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-indigo-900/10 blur-[80px] animate-nebula" 
            style={{ animationDelay: '-10s' }}
         />
      </div>

      {/* 
        LAYER 1: Star Dust (Background)
        Parallax factor: 0.02 (Very slow)
        Effect: Blurred dots
      */}
      <div 
        className="absolute inset-[-5%] z-10" 
        style={{ 
          transform: `translate3d(${mousePos.x * -0.01}px, ${mousePos.y * -0.01}px, 0)`,
          transition: 'transform 0.2s ease-out'
        }}
      >
        {starLayers.dust.map(star => (
          <div 
            key={`d-${star.id}`}
            className="absolute bg-white rounded-full animate-twinkle blur-[1px]"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
              animationDelay: star.animationDelay
            }}
          />
        ))}
      </div>

      {/* 
        LAYER 2: Medium Stars
        Parallax factor: 0.04 (Slow)
      */}
      <div 
        className="absolute inset-[-5%] z-20" 
        style={{ 
          transform: `translate3d(${mousePos.x * -0.02}px, ${mousePos.y * -0.02}px, 0)`,
          transition: 'transform 0.2s ease-out'
        }}
      >
        {starLayers.medium.map(star => (
          <div 
            key={`m-${star.id}`}
            className="absolute bg-indigo-100 rounded-full animate-twinkle"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
              animationDelay: star.animationDelay,
              boxShadow: `0 0 ${star.size}px rgba(165, 180, 252, 0.4)`
            }}
          />
        ))}
      </div>
      
       {/* 
         LAYER 3: Bright Foreground Stars
         Parallax factor: 0.08 (Fastest)
         Effect: Pulse glow animation + stronger shadow
       */}
       <div 
        className="absolute inset-[-5%] z-30" 
        style={{ 
          transform: `translate3d(${mousePos.x * -0.04}px, ${mousePos.y * -0.04}px, 0)`,
          transition: 'transform 0.2s ease-out'
        }}
      >
        {starLayers.bright.map(star => (
          <div 
            key={`b-${star.id}`}
            className="absolute bg-white rounded-full animate-pulse-glow"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.animationDelay,
              boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, 0.8)`
            }}
          />
        ))}
      </div>
      
      {/* Vignette Overlay for focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_100%)] opacity-40 pointer-events-none z-40" />
    </div>
  );
};

export default Background;
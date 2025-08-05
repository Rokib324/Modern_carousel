import React, { useState, useEffect } from 'react';
import men1 from '../assets/men1.jpg';
import men2 from '../assets/men2.jpg';
import men3 from '../assets/men3.jpg';
import women2 from '../assets/women1.jpg';
import women1 from '../assets/women2.jpg';
import women3 from '../assets/women3.jpg';

const teamMembers = [
  { name: 'Emily Kim', role: 'Founder', image: men1 },
  { name: 'Michael Steward', role: 'Creative Director', image: men2 },
  { name: 'Emma Rodriguez', role: 'Lead Developer', image: men3 },
  { name: 'Julia Gimmel', role: 'UX Designer', image: women1 },
  { name: 'Lisa Anderson', role: 'Marketing Manager', image: women2 },
  { name: 'James Wilson', role: 'Product Manager', image: women3 },
];

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const updateCarousel = (newIndex) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((newIndex + teamMembers.length) % teamMembers.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const getCardClass = (i) => {
    const offset = (i - currentIndex + teamMembers.length) % teamMembers.length;
    if (offset === 0) return 'z-10 scale-110';
    if (offset === 1) return 'translate-x-48 scale-90 z-5 opacity-90 grayscale';
    if (offset === 2) return 'translate-x-96 scale-80 z-0 opacity-70 grayscale';
    if (offset === teamMembers.length - 1) return '-translate-x-48 scale-90 z-5 opacity-90 grayscale';
    if (offset === teamMembers.length - 2) return '-translate-x-96 scale-80 z-0 opacity-70 grayscale';
    return 'opacity-0 pointer-events-none';
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') updateCarousel(currentIndex - 1);
      else if (e.key === 'ArrowRight') updateCarousel(currentIndex + 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center overflow-hidden relative">
      <h1 className="absolute top-12 text-[5rem] md:text-[7.5rem] font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-blue-900/35 to-white/0 pointer-events-none whitespace-nowrap font-sans">
        Our Team
      </h1>

      <div className="relative w-full max-w-6xl h-[450px] mt-32 flex items-center justify-center">
        <button
          onClick={() => updateCarousel(currentIndex - 1)}
          className="absolute left-5 top-1/2 -translate-y-1/2 bg-blue-900/60 hover:bg-black/80 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl z-20"
        >
          ‹
        </button>

        <div className="relative w-full h-full flex items-center justify-center perspective">
          {teamMembers.map((member, i) => (
            <div
              key={i}
              onClick={() => updateCarousel(i)}
              className={`absolute w-72 h-96 bg-white rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] cursor-pointer ${getCardClass(i)}`}
            >
              <img
                src={member.image}
                alt={`Team Member ${i + 1}`}
                className="w-full h-full object-cover transition-all duration-700"
              />
            </div>
          ))}
        </div>

        <button
          onClick={() => updateCarousel(currentIndex + 1)}
          className="absolute right-5 top-1/2 -translate-y-1/2 bg-blue-900/60 hover:bg-black/80 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl z-20"
        >
          ›
        </button>
      </div>

      <div className="text-center mt-10 transition-opacity duration-500">
        <h2 className="text-blue-900 text-3xl md:text-4xl font-bold relative inline-block">
          {teamMembers[currentIndex].name}
          <span className="absolute bottom-0 left-[-5rem] w-20 h-0.5 bg-blue-900" />
          <span className="absolute bottom-0 right-[-5rem] w-20 h-0.5 bg-blue-900" />
        </h2>
        <p className="text-gray-500 text-lg md:text-xl mt-2 uppercase tracking-wider">
          {teamMembers[currentIndex].role}
        </p>
      </div>

      <div className="flex justify-center gap-3 mt-10">
        {teamMembers.map((_, i) => (
          <div
            key={i}
            onClick={() => updateCarousel(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${i === currentIndex ? 'bg-blue-900 scale-110' : 'bg-blue-900/20'}`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
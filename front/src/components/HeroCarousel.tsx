'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroCarouselProps {
  images: string[];
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ images }) => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full flex justify-center px-4 pt-2 pb-8 bg-gray-50">
      <div className="w-full max-w-7xl">
        <div className="relative w-full overflow-hidden rounded-3xl bg-white shadow-lg border border-gray-100">
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${current * 100}%)` }}>
            {images.map((img, index) => (
              <div key={index} className="min-w-full h-56 sm:h-80 md:h-105">
                <img src={img} alt={`Slide ${index + 1}`} className="w-full h-full object-contain" />
              </div>
            ))}
          </div>

          <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur p-2 rounded-full shadow hover:bg-white transition" aria-label="Anterior">
            <ChevronLeft size={24} />
          </button>

          <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur p-2 rounded-full shadow hover:bg-white transition" aria-label="Siguiente">
            <ChevronRight size={24} />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button key={index} onClick={() => setCurrent(index)} className={`h-2 w-2 rounded-full transition ${current === index ? 'bg-gray-900' : 'bg-gray-300'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;

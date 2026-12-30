
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const slides = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description:
      "Evaluate your knowledge with our comprehensive skill tests.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description:
      "Continuous improvement through personalized feedback.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description:
      "Connect verified skills with the right opportunities.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const previousSlide = () => {
    setCurrentSlide(
      (previous) => (previous - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setCurrentSlide((previous) => (previous + 1) % slides.length);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      <div className="relative w-full overflow-hidden rounded-xl bg-white shadow-lg">
        {/* Slides */}
        <div className="relative h-[340px] sm:h-[360px] md:h-[390px]">
          {slides.map((slide, index) => (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Slide image */}
              <div className="absolute inset-0 bg-white">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-contain"
                />
              </div>

              {/* Text background */}
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#002b60]/90 via-[#002b60]/70 to-transparent pt-16 pb-12">
                <div className="text-center px-12">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {slide.title}
                  </h3>
                  <p className="text-sm md:text-base text-white">
                    {slide.description}
                  </p>
                </div>
              </div>

              {/* Letter boxes */}
              <div className="absolute top-5 left-0 right-0 z-20 flex justify-center items-center gap-2 sm:gap-4 px-10">
                {slide.letters.map((letter, letterIndex) => (
                  <div
                    key={`${letter}-${letterIndex}`}
                    className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center rounded-lg bg-gradient-to-br from-[#00418d] to-[#0066cc] text-white text-xl sm:text-2xl md:text-3xl font-bold shadow-lg"
                  >
                    {letter}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Previous button */}
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-30 rounded-full bg-white/90 p-2 shadow-md hover:bg-white transition"
        >
          <ChevronLeft className="w-6 h-6 text-[#00418d]" />
        </button>

        {/* Next button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-30 rounded-full bg-white/90 p-2 shadow-md hover:bg-white transition"
        >
          <ChevronRight className="w-6 h-6 text-[#00418d]" />
        </button>

        {/* Four slide indicators */}
        <div className="absolute bottom-3 left-0 right-0 z-30 flex justify-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-[#f73e5d]"
                  : "w-2.5 bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

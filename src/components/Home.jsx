import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import banner1 from "../assets/banner1-min.jpg";
import banner2 from "../assets/banner2-min.jpg";
import banner3 from "../assets/banner3-min.jpg";
import { ChevronLeft, ChevronRight, Sparkles, Calendar, Users, Award } from 'lucide-react';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: banner1,
      alt: "AI Conference",
      title: "Deep Learning",
      highlight: "Summer School 2025",
      subtitle: "Master AI with world-class instructors from IITs and top tech companies",
      badge: "🎓 4 Weeks Intensive Program"
    },
    {
      image: banner2,
      alt: "Deep Learning Workshop",
      title: "Hands-on",
      highlight: "Workshop Experience",
      subtitle: "Build real projects with PyTorch, TensorFlow, and cutting-edge AI tools",
      badge: "💻 50% Theory + 50% Practical"
    },
    {
      image: banner3,
      alt: "Summer School",
      title: "Transform Your",
      highlight: "AI Career",
      subtitle: "Join 500+ students who have accelerated their careers in AI/ML",
      badge: "🚀 Limited Seats Available"
    }
  ];

  const stats = [
    { icon: Users, value: "500+", label: "Students Trained" },
    { icon: Award, value: "23+", label: "Expert Speakers" },
    { icon: Calendar, value: "4", label: "Weeks Program" }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-900/20 to-black z-[1]" />

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 z-[2] overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Carousel Images */}
      <div className="relative h-screen">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-out
              ${currentSlide === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-medium animate-bounce-slow">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            {slides[currentSlide].badge}
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 tracking-tight">
            <span className="text-white">{slides[currentSlide].title}</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient">
              {slides[currentSlide].highlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl lg:text-2xl mb-10 text-white/80 max-w-3xl mx-auto font-light leading-relaxed">
            {slides[currentSlide].subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link
              to="registration"
              smooth={true}
              duration={500}
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-full overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-blue-500/25"
            >
              <span className="relative z-10 flex items-center gap-2">
                Register Now
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>

            <Link
              to="about"
              smooth={true}
              duration={500}
              className="px-8 py-4 border-2 border-white/30 text-white font-medium text-lg rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300 cursor-pointer"
            >
              Learn More
            </Link>
          </div>

          {/* Online Mode Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 border border-green-400/30 text-green-400 text-sm font-medium">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Online Mode • Join from Anywhere
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-24 left-0 right-0 z-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <stat.icon className="w-6 h-6 text-blue-400 mb-2" />
                <span className="text-2xl md:text-3xl font-bold text-white">{stat.value}</span>
                <span className="text-sm text-white/60">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 group"
      >
        <ChevronLeft className="w-6 h-6 text-white group-hover:-translate-x-1 transition-transform" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 group"
      >
        <ChevronRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`h-2 rounded-full transition-all duration-500 ${currentSlide === index
                ? 'w-8 bg-gradient-to-r from-blue-400 to-purple-400'
                : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 text-white/50 text-xs">
        <span>Scroll Down</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-bounce" />
        </div>
      </div>
    </div>
  );
};

export default Home;
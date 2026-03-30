import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthModal from '../public/AuthModal';

export default function SellerLanding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' yoki 'register'
  const navigate = useNavigate();

  const slides = [0, 1, 2];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);

  return (
    <div className="min-h-screen bg-[#f0f0f0] font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b z-50 h-[60px] flex items-center px-10">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">U</div>
          <div>
            <div className="font-bold text-lg leading-none">uzum</div>
            <div className="text-xs text-gray-500 -mt-1">sellers</div>
          </div>
        </div>

        <nav className="ml-auto flex items-center gap-8 text-sm">
          <a href="#" className="hover:text-purple-600 transition">Qo'llab-quvvatlash</a>
          <a href="" className="hover:text-purple-600 transition">Sotuvchi ko'rsatmalari</a>
          
          <button 
            onClick={() => { setAuthMode('login'); setShowAuth(true); }}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-2xl font-semibold transition"
          >
            Kirish
          </button>
        </nav>
      </header>

      {/* Slider */}
      <div className="pt-16 relative h-screen overflow-hidden">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 flex items-center ${currentSlide === i ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            style={{
              background: i === 0 ? 'linear-gradient(135deg, #f8f4ff, #ede0ff)' : 
                         i === 1 ? 'linear-gradient(135deg, #f0f8ff, #d6eaff)' : 
                         'linear-gradient(135deg, #fff8f0, #ffe8cc)'
            }}
          >
            {/* Slide content - sizning dizayningizga moslashtirilgan */}
            <div className="max-w-6xl mx-auto px-10 grid md:grid-cols-2 gap-12 items-center h-full">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/70 px-5 py-2 rounded-full text-purple-600 font-medium mb-6">
                  {i === 0 && "🚀 Uzum Sellers"}
                  {i === 1 && "📦 Logistika"}
                  {i === 2 && "💰 Foyda"}
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                  {i === 0 && <>Biznesingizni <span className="text-purple-600">onlayn</span> olib boring</>}
                  {i === 1 && <>Yetkazib berish — <span className="text-blue-600">bizning ishimiz</span></>}
                  {i === 2 && <>Daromadingizni <span className="text-orange-600">ko'paytiring</span></>}
                </h1>
                <p className="text-lg text-gray-600 mb-10 max-w-md">
                  {i === 0 && "Millionlab xaridorlarga mahsulotingizni yetkazing."}
                  {i === 1 && "Uzum Express orqali butun O'zbekiston bo'ylab tez yetkazish."}
                  {i === 2 && "Qulay komissiya va kuchli marketing vositalari bilan."}
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => { setAuthMode('register'); setShowAuth(true); }}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition shadow-lg"
                  >
                    Sotuvchi bo'lish
                  </button>
                  <button 
                    onClick={() => { setAuthMode('login'); setShowAuth(true); }}
                    className="border-2 border-gray-300 hover:border-purple-600 px-8 py-4 rounded-2xl font-semibold text-lg transition"
                  >
                    Kirish
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Dots */}
        <div className="absolute bottom-10 left-1/2 flex gap-3 -translate-x-1/2 z-10">
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => goToSlide(i)}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all ${currentSlide === i ? 'bg-purple-600 w-8' : 'bg-purple-300'}`}
            />
          ))}
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuth} 
        onClose={() => setShowAuth(false)} 
        initialMode={authMode} 
      />
    </div>
  );
}
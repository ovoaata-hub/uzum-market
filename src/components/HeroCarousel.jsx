import { useEffect, useState, useRef } from "react";

// Faqat 1.png dan 18.png gacha bo'lgan rasmlarni aniq yuklaydi
const imageModules = [
  import("../assets/1.png"),
  import("../assets/2.png"),
  import("../assets/3.png"),
  import("../assets/4.png"),
  import("../assets/5.png"),
  import("../assets/6.png"),
  import("../assets/7.png"),
  import("../assets/8.png"),
  import("../assets/9.png"),
  import("../assets/10.png"),
  import("../assets/11.png"),
  import("../assets/12.png"),
  import("../assets/13.png"),
  import("../assets/14.png"),
  import("../assets/15.png"),
  import("../assets/16.png"),
  import("../assets/17.png"),
  import("../assets/18.png"),
];

export default function HeroCarousel() {
  const [images, setImages] = useState([]);
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);

  // Rasmlarni yuklash
  useEffect(() => {
    Promise.all(imageModules)
      .then((modules) => {
        const loadedImages = modules.map((module) => module.default);
        setImages(loadedImages);
      })
      .catch((err) => {
        console.error("Rasmlarni yuklashda xato:", err);
      });
  }, []);

  // Avtomatik o'tkazish
  useEffect(() => {
    if (images.length === 0) return;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [index, images.length]);

  // Oldingi slayd
  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Keyingi slayd
  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  if (images.length === 0) {
    return (
      <div className="w-full px-4 mt-4 h-[250px] md:h-[350px] bg-gray-200 rounded-2xl flex items-center justify-center text-gray-500">
        Rasmlar yuklanmoqda... (1.png - 18.png)
      </div>
    );
  }

  return (
    <div className="w-full px-4 mt-4">
      <div className="relative overflow-hidden rounded-2xl group">

        {/* Karusel rasmlari */}
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Banner ${i + 1}`}
              className="w-full flex-shrink-0 h-[250px] md:h-[350px] object-cover"
            />
          ))}
        </div>

        {/* Chap va O'ng tugmalar */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all z-20"
        >
          ←
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all z-20"
        >
          →
        </button>

        {/* Indicator nuqtalar */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === index 
                  ? "bg-white scale-125 shadow-lg" 
                  : "bg-white/60 hover:bg-white/90"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
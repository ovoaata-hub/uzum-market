import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function OrderSuccess() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [orderNo] = useState(() => Math.floor(Math.random() * 9000000) + 1000000);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Animatsiya uchun kechikish
    const t = setTimeout(() => setShow(true), 100);
    // Savatni tozalash
    clearCart?.();
    return () => clearTimeout(t);
  }, []);

  const estimatedDate = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toLocaleDateString("uz-UZ", { day: "numeric", month: "long" });
  })();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div
        className={`w-full max-w-lg transition-all duration-700
          ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >

        {/* Asosiy karta */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">

          {/* Yuqori qism — yashil gradient */}
          <div className="bg-gradient-to-br from-purple-600 to-purple-500 px-8 pt-10 pb-12 text-center relative overflow-hidden">

            {/* Orqa fon doiralari */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            {/* Belgi */}
            <div
              className={`w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg transition-all duration-700 delay-200
                ${show ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
            >
              <svg
                className={`transition-all duration-500 delay-400 ${show ? "opacity-100" : "opacity-0"}`}
                width="36" height="36" viewBox="0 0 24 24" fill="none"
              >
                <path
                  d="M5 12l5 5L19 7"
                  stroke="#7c3aed"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h1 className="text-2xl font-bold text-white mb-2">
              Buyurtma qabul qilindi!
            </h1>
            <p className="text-purple-200 text-sm">
              Buyurtmangiz muvaffaqiyatli rasmiylashtirildi
            </p>
          </div>

          {/* Buyurtma raqami */}
          <div className="mx-6 -mt-5 bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4 flex items-center justify-between mb-6">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Buyurtma raqami</p>
              <p className="text-base font-bold text-gray-900">#{orderNo}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 mb-0.5">Yetkazib berish</p>
              <p className="text-sm font-semibold text-purple-600">{estimatedDate}</p>
            </div>
          </div>

          {/* Info qatorlar */}
          <div className="px-6 space-y-4 mb-6">

            {/* Status */}
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl border border-green-100">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-green-800">To'lov amalga oshirildi</p>
                <p className="text-xs text-green-600 mt-0.5">Karta orqali muvaffaqiyatli to'landi</p>
              </div>
            </div>

            {/* Yetkazib berish */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13" rx="1"/>
                  <path d="M16 8h4l3 5v3h-7V8z"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/>
                  <circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Yetkazib berish</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Buyurtmangiz {estimatedDate} kuni yetkazib beriladi
                </p>
              </div>
            </div>

            {/* Bildirishnoma */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.71 3.41 2 2 0 0 1 3.68 1h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l1.06-1.06a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">SMS bildirishnoma</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Telefon raqamingizga holat yuboriladi
                </p>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="px-6 mb-6">
            <div className="flex items-center justify-between mb-2">
              {["Qabul qilindi", "Tayyorlanmoqda", "Yo'lda", "Yetkazildi"].map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-1 flex-1">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                    ${i === 0 ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-400"}`}
                  >
                    {i === 0 ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12l5 5L19 7"/>
                      </svg>
                    ) : i + 1}
                  </div>
                  {i < 3 && (
                    <div className="absolute" />
                  )}
                  <span className={`text-xs text-center leading-tight
                    ${i === 0 ? "text-purple-600 font-medium" : "text-gray-400"}`}
                  >
                    {step}
                  </span>
                </div>
              ))}
            </div>
            {/* progress line */}
            <div className="relative mt-1">
              <div className="absolute top-0 left-[12px] right-[12px] h-1 bg-gray-100 rounded-full -translate-y-8" />
              <div className="absolute top-0 left-[12px] w-[8%] h-1 bg-purple-500 rounded-full -translate-y-8" />
            </div>
          </div>

          {/* Tugmalar */}
          <div className="px-6 pb-8 space-y-3 pt-2">
            <Link
              to="/cart"
              className="block w-full text-center bg-purple-600 hover:bg-purple-700 transition text-white font-bold py-3.5 rounded-xl text-sm"
            >
              Buyurtmalarni kuzatish
            </Link>
            <Link
              to="/"
              className="block w-full text-center bg-gray-100 hover:bg-gray-200 transition text-gray-700 font-semibold py-3.5 rounded-xl text-sm"
            >
              Bosh sahifaga qaytish
            </Link>
          </div>
        </div>

        {/* Pastki eslatma */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Savollar bo'lsa{" "}
          <a href="#" className="text-purple-600 hover:underline">
            qo'llab-quvvatlash xizmatiga
          </a>{" "}
          murojaat qiling
        </p>

      </div>
    </div>
  );
}
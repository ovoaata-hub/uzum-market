// src/components/Header.jsx
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";

import ikon from "../assets/ikon.png";
import ikon1 from "../assets/ikon1.png";
import ikon2 from "../assets/ikon2.png";
import ikon3 from "../assets/ikon3.png";
import ikon4 from "../assets/ikon4.png";
import ikon5 from "../assets/ikon5.png";
import ikon6 from "../assets/ikon6.png";
import ikon7 from "../assets/ikon7.png";

import foto from "../assets/foto.png";
import foto1 from "../assets/foto1.png";
import foto2 from "../assets/foto2.png";
import foto3 from "../assets/foto3.png";
import foto4 from "../assets/foto4.png";
import foto5 from "../assets/foto5.png";
import foto6 from "../assets/foto6.png";
import foto7 from "../assets/foto7.png";
import foto8 from "../assets/foto8.png";
import foto9 from "../assets/foto9.png";
import foto10 from "../assets/foto10.png";
import foto11 from "../assets/foto11.png";
import foto12 from "../assets/foto12.png";
import foto13 from "../assets/foto13.png";
import foto14 from "../assets/foto14.png";
import foto15 from "../assets/foto15.png";
import foto16 from "../assets/foto16.png";
import foto17 from "../assets/foto17.png";
import foto19 from "../assets/foto19.png";
import foto20 from "../assets/foto20.png";
import foto22 from "../assets/foto22.png";
import foto23 from "../assets/foto23.png";
import foto24 from "../assets/foto24.png";
import foto25 from "../assets/foto25.png";
import foto26 from "../assets/foto26.png";

const categories = [
  { name: "Hafta tovarlari", icon: foto, path: "/" },
  { name: "Qishki kolleksiya", icon: foto1, path: "/qishgi-kolleksiya" },
  { name: "Sizning go'zalligingiz", icon: foto2, path: "/gozallik" },
  { name: "Xobbi va ijod", icon: foto3, path: "/xobbi-va-ijod" },
  { name: "Smartfonlar", icon: foto4, path: "/smartfonlar" },
  { name: "Turizm, baliq ovi va ovchilik", icon: foto5, path: "/turizm-baliq-ovi" },
  { name: "Elektronika", icon: foto6, path: "/elektronika" },
  { name: "Maishiy texnika", icon: foto7, path: "/maishiy-texnika" },
  { name: "Kiyim", icon: foto8, path: "/kiyim" },
  { name: "Poyabzallar", icon: foto9, path: "/poyabzallar" },
  { name: "Aksessuarlar", icon: foto10, path: "/aksessuarlar" },
  { name: "Go'zallik va parvarish", icon: foto11, path: "/gozallik-va-parvarish" },
  { name: "Salomatlik", icon: foto12, path: "/salomatlik" },
  { name: "Uy-ro'zg'or buyumlari", icon: foto14, path: "/uy-rozgor-buyumlari" },
  { name: "Qurilish va ta'mirlash", icon: foto13, path: "/qurilish-va-tamirlash" },
  { name: "Avtotovarlar", icon: foto16, path: "/avtotovarlar" },
  { name: "Bolalar tovarlari", icon: foto17, path: "/bolalar-tovarlari" },
  { name: "Sport va hordiq", icon: foto19, path: "/sport-va-hordiq" },
  { name: "Oziq-ovqat mahsulotlari", icon: foto20, path: "/oziq-ovqat" },
  { name: "Maishiy kimyoviy moddalar", icon: foto22, path: "/maishiy-kimyoviy-moddalar" },
  { name: "Kanselyariya tovarlari", icon: foto23, path: "/kanselyariya" },
  { name: "Hayvonlar uchun tovarlar", icon: foto24, path: "/hayvonlar-uchun" },
  { name: "Kitoblar", icon: foto25, path: "/kitoblar" },
  { name: "Dacha, bog' va tomorqa", icon: foto26, path: "/dacha-bog-tomorqa" },
  { name: "Reabilitatsiya uchun subsidiyalangan mahsulotlar", icon: foto15, path: "/reabilitatsiya" },
];

// Kategoriyalar grid paneli (Uzum uslubida)
function CategoriesPanel({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-50"
      onClick={onClose}
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/30" />

      {/* panel */}
      <div
        className="absolute left-0 right-0 bg-white shadow-2xl"
        style={{ top: "112px" }} // header balandligiga qarab
        onClick={(e) => e.stopPropagation()}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4">
            {categories.map((cat, i) => (
              <Link
                key={i}
                to={cat.path}
                onClick={onClose}
                className="flex flex-col items-center gap-2 group text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-purple-50 transition overflow-hidden">
                  <img
                    src={cat.icon}
                    alt={cat.name}
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <span className="text-xs text-gray-600 group-hover:text-purple-600 leading-tight transition line-clamp-2">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const { cartItems } = useCart();
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);       // "Yana" bosilganda
  const [showCatalog, setShowCatalog] = useState(false); // "Katalog" bosilganda
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Esc bilan yopish
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setShowAll(false);
        setShowCatalog(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleSearch = () => {
    if (!search.trim()) return;
    navigate(`/search/${encodeURIComponent(search)}`);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const closeAll = () => {
    setShowAll(false);
    setShowCatalog(false);
  };

  return (
    <>
      <header className="bg-white sticky top-0 z-40 shadow-sm">

        {/* TOP BAR */}
        <div className="container mx-auto px-4 h-10 flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-5">
            <button className="flex items-center gap-1 hover:text-purple-600">
              <img src={ikon} className="w-3" alt="" /> Toshkent
              <img src={ikon1} className="w-3" alt="" />
            </button>
            <Link to="/topshirishpunktlari" className="hover:text-purple-600">
              Topshirish punktlari
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/uzum-seller" className="hover:text-purple-600">Sotuvchi bolish</Link>
            <Link to="/cart" className="hover:text-purple-600">Sharhlar</Link>
            <Link to="/" className="hover:text-purple-600">Ijtimoiy promokodlar</Link>
            <a href="#" className="hover:text-purple-600">Savol-javob</a>
            <button className="flex items-center gap-1 hover:text-purple-600">
              <img src={ikon2} className="w-4" alt="" /> O'zbekcha
            </button>
          </div>
        </div>

        {/* MAIN HEADER */}
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <Link to="/">
            <img src={ikon3} className="w-32" alt="Logo" />
          </Link>

          {/* Katalog tugmasi */}
          <button
            onClick={() => { setShowCatalog(!showCatalog); setShowAll(false); }}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition
              ${showCatalog ? "bg-purple-700 text-white" : "bg-purple-600 text-white hover:bg-purple-700"}`}
          >
            <span className="text-lg leading-none">☰</span> Katalog
          </button>

          {/* SEARCH */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Qidirish..."
              className="w-full bg-gray-100 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-200"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2"
              onClick={handleSearch}
            >
              <img src={ikon5} className="w-5" alt="" />
            </button>
          </div>

          {/* ICONS */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/profile" className="flex flex-col items-center gap-0.5 text-xs text-gray-600 hover:text-purple-600">
              <img src={ikon4} className="w-6" />
              <span>Kirish</span>
            </Link>
            <button className="flex flex-col items-center gap-0.5 text-xs text-gray-600 hover:text-purple-600">
              <img src={ikon6} className="w-6" alt="" />
              <span>Saralangan</span>
            </button>
            <Link to="/cart" className="relative flex flex-col items-center gap-0.5 text-xs text-gray-600 hover:text-purple-600">
              <img src={ikon7} className="w-6" alt="" />
              <span>Savat</span>
              {totalQty > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                  {totalQty}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* CATEGORY BAR */}
        <div className="border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-1 py-2 overflow-x-auto scrollbar-hide">
              {categories.slice(0, 9).map((cat, i) => (
                <Link
                  key={i}
                  to={cat.path}
                  className="shrink-0 text-sm text-gray-600 hover:text-purple-600 px-3 py-1.5 rounded-lg hover:bg-purple-50 transition whitespace-nowrap"
                >
                  {cat.name}
                </Link>
              ))}

              {/* Yana tugmasi */}
              <button
                onClick={() => { setShowAll(!showAll); setShowCatalog(false); }}
                className={`shrink-0 flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg transition whitespace-nowrap font-medium
                  ${showAll ? "text-purple-600 bg-purple-50" : "text-gray-600 hover:text-purple-600 hover:bg-purple-50"}`}
              >
                Yana
                <svg
                  className={`w-4 h-4 transition-transform ${showAll ? "rotate-180" : ""}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* KATEGORIYALAR PANELI (Katalog yoki Yana bosilganda) */}
      {(showAll || showCatalog) && (
        <CategoriesPanel onClose={closeAll} />
      )}
    </>
  );
}
// src/pages/ProductDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import ikon from "../assets/ikon9.png";
import ikon1 from "../assets/ikon10.png";

export default function ProductDetail() {
  const { category, id } = useParams(); // URLdagi category va id
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [similar, setSimilar] = useState([]);

  // URL → db.json key mapping
 const API_MAP = {
  elektronika: "products",
  kiyim: "kiyim",
  shoes: "shoes",
  poyabzallar: "shoes",
  uyrozgor: "home",
  accessories: "accessories",
  qishki: "qishkiKolleksiya",
  gozallik: "gozallik"
};


  const api = API_MAP[category];

  useEffect(() => {
    if (!api) return;

    axios
      .get(`http://localhost:5000/${api}`)
      .then((res) => {
        const found = res.data.find((p) => String(p.id) === String(id));

        if (!found) {
          console.error("Mahsulot topilmadi:", id);
          return;
        }

        // rasm arrayga
        const images = found.img || (found.image ? [found.image] : []);
        setProduct({ ...found, images });
        setActiveImage(images[0]);

        // o‘xshash mahsulotlar
        setSimilar(res.data.filter((p) => p.id !== found.id).slice(0, 4));
      })
      .catch((err) => console.error("Axios error:", err));
  }, [category, id, api]);

  if (!product) return <p className="text-center mt-20">Yuklanmoqda...</p>;

  const handleAddCart = () => {
    addToCart(product, category);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* LEFT */}
        <div className="lg:col-span-2">
          <h1 className="text-2xl font-bold mb-4">{product.title}</h1>

          <div className="flex gap-4  mb-6">
            <div className="flex flex-col gap-2">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-20 object-cover border rounded cursor-pointer ${activeImage === img ? "" : ""
                    }`}
                />
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className="bg-gray-100 rounded-xl p-4 flex items-center justify-center"
                >
                  <img
                    src={img}
                    className="h-[350px] w-full object-contain hover:scale-105 transition"
                  />
                </div>
              ))}
            </div>

          </div>

          <p className="text-gray-600">{product.description || "Tavsif yo‘q"}</p>
        </div>

        {/* RIGHT */}
        <div className="bg-white shadow-xl rounded-2xl p-6 sticky top-8 space-y-6 border border-gray-100">

          {/* Narx bloki */}
          <div className="space-y-2">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-3xl font-bold text-purple-700">
                {product.price?.toLocaleString() || "0"} so‘m
              </span>

              {product.oldPrice && product.oldPrice > product.price && (
                <>
                  <span className="text-xl text-gray-500 line-through">
                    {product.oldPrice.toLocaleString()} so‘m
                  </span>
                  <span className="bg-red-100 text-red-700 px-2.5 py-1 rounded-full text-sm font-medium">
                    -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            {/* Foyda/Tez sotilmoqda */}
            <div className="flex flex-wrap gap-2 text-sm">
              {product.oldPrice && (
                <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full">
                  Foyda: {(product.oldPrice - product.price).toLocaleString()} so‘m
                </span>
              )}
              <span className="bg-amber-50 text-amber-800 px-3 py-1 rounded-full">
                🔥 Bu haftada {Math.floor(Math.random() * 40 + 10)}+ dona sotildi
              </span>
            </div>
          </div>

          {/* Asosiy harakat tugmalari */}
          <div className="space-y-3">
            <button
              onClick={handleAddCart}
              className="w-full bg-purple-600 text-white py-3 rounded-xl"
            >
              🛒 Savatga qo‘shish
            </button>


          </div>

          {/* Yetkazib berish + kafolat */}
          <div className="space-y-4 pt-4 border-t border-gray-200 text-sm">
            <div className="flex items-start gap-3">
              <span className="text-2xl w-10 mt-1"><img src={ikon} alt="" /></span>
              <div>
                <p className="font-semibold text-gray-800">Ertaga yetkazib beramiz</p>
                <p className="text-gray-600">Toshkent shahri bo‘ylab 24 soat ichida</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl w-8 ml-1 mt-1"><img src={ikon1} alt="" /></span>
              <div>
                <p className="font-semibold text-gray-800">14 kun ichida qaytarish</p>
                <p className="text-gray-600">Hech qanday sababsiz qaytarish mumkin</p>
              </div>
            </div>
          </div>

          {/* To‘lov usullari */}
          <div className="pt-2">

            <div className="pt-2">
              <p className="text-sm text-gray-600 mb-3 font-medium">
                To‘lov usullari:
              </p>

              <div className="flex flex-wrap gap-3 sm:gap-4">
                {/* Click */}
                <img
                  src="https://bank.uz/upload/iblock/4cb/2q9uyqhuzg92fep7r5cfd9utl4wgdcus.png"
                  alt="Click"
                  className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />

                {/* Payme */}
                <img
                  src="https://play-lh.googleusercontent.com/JCBYxCERUToAIM2Es2qiEohYPt2ii-ekW7CRlX3qTT_atWfekr78JIfOFBFO0CQEkrgN=w600-h300-pc0xffffff-pd"
                  alt="Payme"
                  className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />

                {/* Uzum */}
                <img
                  src="https://play-lh.googleusercontent.com/nIm_1qFIlGn7IBsBAS8Tdibf6suQe36WBIuOZqZQ2WNrWgeGMgEYGb0-TfL-cWclv64=w240-h480-rw"
                  alt="Uzum"
                  className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />

                {/* Humo */}
                <img
                  src="https://humocard.uz/upload/medialibrary/208/8x0p9hi3h9jww0flwdm92dayhn0flulj/humo-logo-more.png"
                  alt="Humo"
                  className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />

                {/* Uzcard */}
                <img
                  src="https://api.uzcard.uz/wp-content/uploads/2024/07/Uzcard_Logo_-3.png"
                  alt="Uzcard"
                  className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />

                {/* Visa */}
                <img
                  src="https://download.logo.wine/logo/Visa_Inc./Visa_Inc.-Logo.wine.png"
                  alt="Visa"
                  className="h-9 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>
          </div>

          {/* Qo‘shimcha kichik ma'lumot */}
          <div className="text-xs text-gray-500 text-center pt-3 border-t border-gray-100">
            Mahsulotni bugun soat 15:00 gacha buyurtma qilsangiz — ertaga qo‘lingizda!
          </div>

        </div>
      </div>

      {/* SIMILAR */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
        {similar.map((p) => (
          <div
            key={p.id}
            onClick={() => navigate(`/product/${category}/${p.id}`)}
            className="bg-white p-4 rounded-xl shadow cursor-pointer"
          >
            <img src={p.img?.[0]} className="h-32 mx-auto object-contain" />
            <p className="text-sm mt-2">{p.title}</p>
            <p className="text-purple-600 font-bold">{p.price.toLocaleString()} so‘m</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import uzum from "../assets/uzum.cart.png";

import promocodesData from "../../db.json";
const promocodes = promocodesData.promocodes;

// ─── Yetkazib berish narxi modali ─────────────────────────────────────────────
function DeliveryModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 text-sm transition"
        >✕</button>

        <h2 className="text-lg font-bold text-gray-900 mb-6 leading-snug pr-8">
          Yetkazib berishning narxi buyurtmaning summasiga bog'liq
        </h2>

        <div className="mb-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <span className="font-semibold text-gray-800 text-sm">Topshirish punktiga</span>
          </div>
          <div className="space-y-3">
            {[
              { range: "20 000 so'mgacha",          price: "7 000 so'm", free: false },
              { range: "20 000 so'm–70 000 so'm",   price: "5 000 so'm", free: false },
              { range: "70 000 so'm–90 000 so'm",   price: "3 000 so'm", free: false },
              { range: "90 000 so'mdan boshlab",     price: "bepul",      free: true  },
            ].map((row, i) => (
              <div key={i} className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{row.range}</span>
                <span className={`text-sm font-semibold ${row.free ? "text-green-500" : "text-gray-900"}`}>{row.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 my-5" />

        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8">
                <rect x="1" y="3" width="15" height="13" rx="1"/>
                <path d="M16 8h4l3 5v3h-7V8z"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <span className="font-semibold text-gray-800 text-sm">Kuryer orqali</span>
          </div>
          <div className="space-y-3">
            {[
              { range: "1 000 000 so'mgacha",       price: "30 000 so'm", free: false },
              { range: "1 000 000 so'mdan boshlab",  price: "bepul",       free: true  },
            ].map((row, i) => (
              <div key={i} className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{row.range}</span>
                <span className={`text-sm font-semibold ${row.free ? "text-green-500" : "text-gray-900"}`}>{row.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Asosiy Cart ───────────────────────────────────────────────────────────────
export default function Cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeItem, totalPrice: subtotal } = useCart();
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const [promoCode, setPromoCode]             = useState("");
  const [appliedCode, setAppliedCode]         = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [error, setError]                     = useState("");
  const [checkedAll, setCheckedAll]           = useState(true);
  const [showDelivery, setShowDelivery]       = useState(false);
  const [zasstend, setZasstend]               = useState([]); // keyinroq uchun saqlangan

  // Mahsulotni zasstendga o'tkazish
  const moveToZasstend = (item) => {
    setZasstend(prev => {
      const exists = prev.find(z => z.uniqueId === item.uniqueId);
      if (exists) return prev;
      return [...prev, { ...item }];
    });
    removeItem(item.uniqueId);
  };

  // Zasstenddan savatga qaytarish
  const restoreFromZasstend = (uniqueId) => {
    const item = zasstend.find(z => z.uniqueId === uniqueId);
    if (!item) return;
    // CartContext da addItem bo'lsa, uni chaqirish kerak
    // Agar yo'q bo'lsa, increaseQuantity orqali urinib ko'ramiz
    // Oddiy yechim: zasstenddan chiqarib, cartga qo'shish
    setZasstend(prev => prev.filter(z => z.uniqueId !== uniqueId));
    // window event orqali CartContext ga xabar beramiz
    window.dispatchEvent(new CustomEvent("restore-cart-item", { detail: item }));
  };

  // Zasstendni to'liq tozalash
  const clearZasstend = () => setZasstend([]);

  const calculateDelivery = (total) => {
    if (total >= 90000) return 0;
    if (total >= 70000) return 3000;
    if (total >= 20000) return 5000;
    return 7000;
  };

  const getDeliveryHint = (total) => {
    if (total >= 90000) return null;
    return `Yana ${(90000 - total).toLocaleString("uz-UZ")} so'm va topshirish punktiga bepul yetkazamiz`;
  };

  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const totalAfterDisc = subtotal - discountAmount;
  const deliveryCost   = calculateDelivery(totalAfterDisc);
  const finalTotal     = totalAfterDisc + deliveryCost;
  const savedAmount    = subtotal - finalTotal + deliveryCost;

  const applyPromo = () => {
    setError("");
    const code = promoCode.toUpperCase();
    if (promocodes[code]) {
      setDiscountPercent(promocodes[code]);
      setAppliedCode(code);
      setPromoCode("");
    } else {
      setError("Noto'g'ri promokod");
    }
  };

  const removePromo = () => {
    setDiscountPercent(0);
    setAppliedCode("");
    setError("");
  };

  // Bo'sh savat
  if (cartItems.length === 0 && zasstend.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
        <img className="w-52 mb-8" src={uzum} alt="Bo'sh savat" />
        <h2 className="text-2xl font-bold text-gray-800 mb-3 text-center">
          Savatingiz hozircha bo'sh
        </h2>
        <p className="text-gray-500 text-center max-w-sm mb-8 text-sm leading-relaxed">
          Bosh sahifadan boshlang — kerakli tovarni qidiruv orqali topishingiz yoki to'plamlarni ko'rishingiz mumkin
        </p>
        <Link to="/" className="px-8 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition text-sm">
          Bosh sahifa
        </Link>
      </div>
    );
  }

  const groups = [{
    label: "Uzum Market yetkazib berishi",
    delivery: "Ertaga yetkazib beramiz",
    items: cartItems,
  }];

  return (
    <>
      {showDelivery && <DeliveryModal onClose={() => setShowDelivery(false)} />}

      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Sarlavha */}
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Savatingiz,{" "}
            <span className="text-gray-400 font-normal">{totalItems} mahsulot</span>
          </h1>

          <div className="flex gap-6 items-start">

            {/* ── Chap: Mahsulotlar ── */}
            <div className="flex-1 min-w-0 space-y-4">

              {/* Hammasini yechish */}
              {cartItems.length > 0 && (
                <div className="bg-white rounded-2xl px-5 py-4 flex items-center gap-3 shadow-sm border border-gray-100">
                  <button
                    onClick={() => setCheckedAll(!checkedAll)}
                    className={`w-5 h-5 rounded flex items-center justify-center transition border-2
                      ${checkedAll ? "bg-purple-600 border-purple-600" : "border-gray-300"}`}
                  >
                    {checkedAll && (
                      <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                        <path d="M1 4L4.5 7.5L11 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>
                  <span className="text-sm font-medium text-gray-700">Hammasini yechish</span>
                </div>
              )}

              {/* Mahsulotlar guruhi */}
              {cartItems.length > 0 && groups.map((group, gi) => (
                <div key={gi} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-5 pt-5 pb-2">
                    <p className="text-xs text-gray-400 mb-0.5">{group.label}</p>
                    <p className="text-base font-bold text-gray-900">{group.delivery}</p>
                  </div>

                  {group.items.map((item, idx) => (
                    <div key={item.uniqueId}>
                      {idx > 0 && <div className="border-t border-gray-100 mx-5" />}
                      <div className="px-5 py-5 flex gap-4">

                        {/* Checkbox */}
                        <button
                          className={`mt-1 w-5 h-5 rounded flex items-center justify-center shrink-0 transition border-2
                            ${checkedAll ? "bg-purple-600 border-purple-600" : "border-gray-300"}`}
                        >
                          {checkedAll && (
                            <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                              <path d="M1 4L4.5 7.5L11 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </button>

                        {/* Rasm */}
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                          <img
                            src={item.img?.[0] || item.image || "https://via.placeholder.com/80"}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Ma'lumot */}
                        <div className="flex-1 min-w-0">
                          {item.badge && (
                            <span className="inline-block text-xs font-bold text-white bg-purple-500 rounded px-2 py-0.5 mb-1">
                              {item.badge}
                            </span>
                          )}
                          <p className="text-sm text-gray-800 font-medium leading-snug mb-1 line-clamp-2">{item.title}</p>
                          <p className="text-xs text-gray-400">
                            Sotuvchi: <span className="text-gray-600 font-medium">{item.brend || item.brand || "Do'kon"}</span>
                          </p>
                          {item.color && (
                            <p className="text-xs text-gray-400">
                              Rang: <span className="text-gray-600 font-medium">{item.color}</span>
                            </p>
                          )}

                          {/* Keyinroq uchun saqlash tugmasi */}
                          <button
                            onClick={() => moveToZasstend(item)}
                            className="mt-2 flex items-center gap-1 text-xs text-purple-500 hover:text-purple-700 transition font-medium"
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                            </svg>
                            Keyinroq uchun saqlash
                          </button>
                        </div>

                        {/* Narx + miqdor + o'chirish */}
                        <div className="flex flex-col items-end justify-between shrink-0">
                          <button
                            onClick={() => removeItem(item.uniqueId)}
                            className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-400 transition mb-2"
                          >
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                              <polyline points="3 6 5 6 21 6"/>
                              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                              <path d="M10 11v6M14 11v6"/>
                              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                            </svg>
                            Yo'q qilish
                          </button>

                          <div className="text-right mb-3">
                            <p className="text-base font-bold text-purple-600">
                              {(item.price * item.quantity).toLocaleString("uz-UZ")} so'm
                            </p>
                            {item.oldprice && (
                              <p className="text-xs text-gray-400">
                                Uzum kartasiz {(item.oldprice * item.quantity).toLocaleString("uz-UZ")} so'm
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-1.5">
                            <button
                              onClick={() => decreaseQuantity(item.uniqueId)}
                              className="text-gray-500 hover:text-purple-600 text-lg leading-none transition w-5 text-center"
                            >−</button>
                            <span className="text-sm font-semibold text-gray-800 min-w-[20px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => increaseQuantity(item.uniqueId)}
                              className="text-gray-500 hover:text-purple-600 text-lg leading-none transition w-5 text-center"
                            >+</button>
                          </div>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              ))}

              {/* ── ZASSTEND bo'limi ── */}
              {zasstend.length > 0 && (
                <div>
                  {/* Sarlavha */}
                  <div className="flex items-center justify-between py-3">
                    <h3 className="text-lg font-bold text-gray-900">
                      Keyinroq uchun saqlangan{" "}
                      <span className="text-gray-400 font-normal text-base">{zasstend.length} ta</span>
                    </h3>
                    <button
                      onClick={clearZasstend}
                      className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-400 transition"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                      </svg>
                      Hammasini o'chirish
                    </button>
                  </div>

                  {/* Zasstend kartalari */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {zasstend.map((item, idx) => (
                      <div key={item.uniqueId}>
                        {idx > 0 && <div className="border-t border-gray-100 mx-5" />}
                        <div className="px-5 py-5 flex gap-4 items-center">

                          {/* Rasm */}
                          <div className="w-18 h-18 w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0 opacity-70">
                            <img
                              src={item.img?.[0] || item.image || "https://via.placeholder.com/64"}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Ma'lumot */}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-600 font-medium leading-snug mb-1 line-clamp-2">{item.title}</p>
                            <p className="text-xs text-gray-400 mb-2">
                              Sotuvchi: <span className="text-gray-500">{item.brend || item.brand || "Do'kon"}</span>
                            </p>
                            <p className="text-sm font-bold text-purple-600">
                              {(item.price * item.quantity).toLocaleString("uz-UZ")} so'm
                            </p>
                          </div>

                          {/* Tugmalar */}
                          <div className="flex flex-col gap-2 shrink-0">
                            <button
                              onClick={() => restoreFromZasstend(item.uniqueId)}
                              className="flex items-center gap-1.5 text-xs font-semibold text-purple-600 hover:text-purple-800 border border-purple-200 hover:border-purple-400 rounded-xl px-3 py-2 transition"
                            >
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 3h18M3 9h18M3 15h18M3 21h18"/>
                              </svg>
                              Savatga qaytarish
                            </button>
                            <button
                              onClick={() => setZasstend(prev => prev.filter(z => z.uniqueId !== item.uniqueId))}
                              className="text-xs text-gray-400 hover:text-red-400 transition text-center py-1"
                            >
                              O'chirish
                            </button>
                          </div>

                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tugagan bo'lim */}
              {cartItems.length === 0 && zasstend.length > 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-400 text-sm">Savat bo'sh. Zasstenddan mahsulotlarni qaytaring.</p>
                </div>
              )}

            </div>

            {/* ── O'ng: Buyurtma paneli ── */}
            <div className="w-80 shrink-0 space-y-3">

              {/* Bepul yetkazib berish banner */}
              {getDeliveryHint(totalAfterDisc) && cartItems.length > 0 && (
                <button
                  onClick={() => setShowDelivery(true)}
                  className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3 flex items-center justify-between hover:border-purple-200 transition group"
                >
                  <span className="text-sm text-gray-700 text-left leading-snug">
                    {getDeliveryHint(totalAfterDisc)}
                  </span>
                  <svg className="shrink-0 ml-2 text-gray-400 group-hover:text-purple-500 transition" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6"/>
                  </svg>
                </button>
              )}

              {/* Buyurtma summasi */}
              {cartItems.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Buyurtmangiz</h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">{totalItems} mahsulotlar</span>
                      <span className="text-gray-700 font-medium">{subtotal.toLocaleString("uz-UZ")} so'm</span>
                    </div>
                    {discountPercent > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Chegirma ({discountPercent}%)</span>
                        <span className="text-green-500 font-medium">-{discountAmount.toLocaleString("uz-UZ")} so'm</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-gray-100 pt-4 mb-1">
                    <p className="text-sm text-gray-500 mb-0.5">Jami</p>
                    <p className="text-sm text-gray-500 mb-1">Uzum kartasi bilan to'lov amalga oshirilganda:</p>
                    <p className="text-2xl font-bold text-purple-600 mb-1">
                      {finalTotal.toLocaleString("uz-UZ")} so'm
                    </p>
                    {savedAmount > 0 && (
                      <p className="text-sm font-semibold text-green-500">
                        Tejovingiz: {savedAmount.toLocaleString("uz-UZ")} so'm
                      </p>
                    )}
                    <div className="flex justify-between text-sm text-gray-400 mt-1">
                      <span>Boshqa yo'l bilan to'lash</span>
                      <span>{(totalAfterDisc + deliveryCost).toLocaleString("uz-UZ")} so'm</span>
                    </div>
                  </div>

                  <button
                    onClick={() => navigate("/checkout")}
                    className="w-full mt-4 bg-purple-600 hover:bg-purple-700 transition text-white font-bold py-3.5 rounded-xl text-sm"
                  >
                    Rasmiylashtirishga o'tish
                  </button>

                  {/* Promokod */}
                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Promokod</h4>
                    {appliedCode ? (
                      <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-3 py-2">
                        <span className="text-sm font-bold text-green-700">{appliedCode} ({discountPercent}%)</span>
                        <button onClick={removePromo} className="text-gray-400 hover:text-red-500 transition text-xs">✕</button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                          placeholder="Kodni kiriting"
                          className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition"
                        />
                        <button
                          onClick={applyPromo}
                          className="bg-purple-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-purple-700 transition"
                        >
                          Qo'llash
                        </button>
                      </div>
                    )}
                    {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
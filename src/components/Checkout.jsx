import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

// ─── Yangi oluvchi modali ─────────────────────────────────────────────────────
function AddReceiverModal({ onClose, onSave }) {
  const [form, setForm] = useState({ ism: "", familiya: "", telefon: "+998" });

  const handleSave = () => {
    if (!form.ism || !form.familiya || form.telefon.length < 8) return;
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-7">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 text-sm transition"
        >✕</button>

        <h2 className="text-lg font-bold text-gray-900 mb-6">Yangi oluvchi</h2>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Ism</label>
            <input
              value={form.ism}
              onChange={e => setForm(p => ({ ...p, ism: e.target.value }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Familiya</label>
            <input
              value={form.familiya}
              onChange={e => setForm(p => ({ ...p, familiya: e.target.value }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Telefon raqami</label>
            <input
              value={form.telefon}
              onChange={e => setForm(p => ({ ...p, telefon: e.target.value }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition"
            />
            <p className="text-xs text-gray-400 mt-2">
              Buyurtma holati haqida bildirishnoma yuboramiz. Yetkazib berish bo'yicha
              savollar bo'lsa, qo'ng'iroq qilamiz
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl text-sm transition"
        >
          Saqlash
        </button>
      </div>
    </div>
  );
}

// ─── Topshirish punkti tanlash modali ────────────────────────────────────────
function SelectPointModal({ onClose, onSelect }) {
  const points = [
    { id: 1, name: "Mirobod tumani, Mehrjon ko'chasi, 2 uy", time: "10:00 - 20:00" },
    { id: 2, name: "Yashnobod tumani, 2 mavzesi, 6 uy", time: "10:00 - 20:00" },
    { id: 3, name: "Chilonzor tumani, Bunyodkor ko'chasi, 14", time: "09:00 - 19:00" },
    { id: 4, name: "Yunusobod tumani, 19-mavze, 8 uy", time: "10:00 - 21:00" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-7 max-h-[80vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 text-sm transition"
        >✕</button>
        <h2 className="text-lg font-bold text-gray-900 mb-5">Topshirish punktini tanlang</h2>
        <div className="space-y-3">
          {points.map(p => (
            <button
              key={p.id}
              onClick={() => { onSelect(p); onClose(); }}
              className="w-full text-left border border-gray-200 rounded-xl px-4 py-3 hover:border-purple-400 hover:bg-purple-50 transition"
            >
              <p className="text-sm font-medium text-gray-800">Toshkent sh., {p.name}</p>
              <p className="text-xs text-gray-400 mt-1">⏰ {p.time}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Manzil kiritish modali (Kuryer uchun) ───────────────────────────────────
function AddressModal({ onClose, onSave }) {
  const [addr, setAddr] = useState("");
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-7">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 text-sm"
        >✕</button>
        <h2 className="text-lg font-bold text-gray-900 mb-5">Yetkazib berish manzili</h2>
        <label className="text-sm text-gray-600 mb-1 block">To'liq manzil</label>
        <input
          value={addr}
          onChange={e => setAddr(e.target.value)}
          placeholder="Ko'cha, uy, xonadon..."
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition"
        />
        <button
          onClick={() => { if (addr) { onSave(addr); onClose(); } }}
          className="mt-5 w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl text-sm transition"
        >
          Saqlash
        </button>
      </div>
    </div>
  );
}

// ─── Asosiy Checkout sahifasi ─────────────────────────────────────────────────
export default function Checkout() {
  const { cartItems, totalPrice } = useCart();
  const navigate = useNavigate();

  // Yetkazib berish usuli: 'punkt' | 'kuryer'
  const [deliveryType, setDeliveryType] = useState("punkt");

  // Topshirish punkti
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [showPointModal, setShowPointModal] = useState(false);

  // Kuryer manzil
  const [address, setAddress] = useState("");
  const [showAddressModal, setShowAddressModal] = useState(false);

  // Oluvchi
  const [receiver, setReceiver] = useState(null);
  const [showReceiverModal, setShowReceiverModal] = useState(false);

  // To'lov turi: 'uzum' | 'karta' | 'naxt' | 'muddatli'
  const [paymentType, setPaymentType] = useState("uzum");

  // Tanlangan sana (kuryer uchun)
  const [selectedDate, setSelectedDate] = useState(0);

  const deliveryCost = deliveryType === "punkt" ? 5000 : 30000;
  const discount = Math.round(totalPrice * 0.69);
  const jami = totalPrice - discount + deliveryCost;

  const dates = [
    { label: "1 apr", day: "chor" },
    { label: "2 apr", day: "pay" },
    { label: "3 apr", day: "juma" },
    { label: "4 apr", day: "shan" },
    { label: "5 apr", day: "yak" },
  ];

  const paymentOptions = [
    {
      id: "uzum",
      title: "Uzum kartasi bilan",
      desc: "Uzum Bank ilovasida kartani rasmiylashtirish va buyurtma uchun to'lash mumkin",
      badge: "30% gacha chegirma",
      icon: (
        <div className="w-9 h-9 bg-purple-100 rounded-lg flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="5" width="20" height="14" rx="2" fill="#7c3aed" opacity=".15"/>
            <rect x="2" y="9" width="20" height="3" fill="#7c3aed"/>
          </svg>
        </div>
      ),
    },
    {
      id: "karta",
      title: "Karta orqali onlayn",
      desc: "UZCARD, HUMO, Visa, MasterCard",
      icon: (
        <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="5" width="20" height="14" rx="2" fill="#2563eb" opacity=".2"/>
            <rect x="2" y="9" width="20" height="3" fill="#2563eb"/>
          </svg>
        </div>
      ),
    },
    {
      id: "naxt",
      title: "Olinganda to'lanadi",
      desc: "Kuryerga — faqat naqd pulda yoki QR kod orqali, topshirish punktlarida — naqd pul va karta orqali",
      warning: "Buyurtma o'z vaqtida olib ketilmasa, yangi xaridlarga faqat karta orqali onlayn yoki nasiya asosida to'lash mumkin bo'ladi",
      icon: (
        <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
            <path d="M12 6v6l4 2"/>
          </svg>
        </div>
      ),
    },
    {
      id: "muddatli",
      title: "Muddatli to'lovga",
      desc: "35 000 so'mdan boshlangan buyurtmalarga amal qiladi",
      disabled: jami < 35000,
      icon: (
        <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="1.8">
            <rect x="2" y="3" width="20" height="14" rx="2"/>
            <path d="M8 21h8M12 17v4"/>
          </svg>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 font-sans">
      {showReceiverModal && (
        <AddReceiverModal onClose={() => setShowReceiverModal(false)} onSave={setReceiver} />
      )}
      {showPointModal && (
        <SelectPointModal onClose={() => setShowPointModal(false)} onSelect={setSelectedPoint} />
      )}
      {showAddressModal && (
        <AddressModal onClose={() => setShowAddressModal(false)} onSave={setAddress} />
      )}

      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Buyurtma</h1>
        <p className="text-sm text-gray-400 mb-6">Uzum Market yetkazib berishi</p>

        <div className="flex gap-6 items-start">

          {/* ── Chap qism ── */}
          <div className="flex-1 min-w-0 space-y-4">

            {/* Olish usuli */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-base font-bold text-gray-900 mb-4">Olish usuli</h2>

              {/* Toggle */}
              <div className="grid grid-cols-2 bg-gray-100 rounded-xl p-1 mb-5">
                <button
                  onClick={() => setDeliveryType("punkt")}
                  className={`py-2.5 rounded-lg text-sm font-medium transition
                    ${deliveryType === "punkt"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"}`}
                >
                  Topshirish punkti
                  <span className="block text-xs font-normal text-gray-400">5 000 so'm</span>
                </button>
                <button
                  onClick={() => setDeliveryType("kuryer")}
                  className={`py-2.5 rounded-lg text-sm font-medium transition
                    ${deliveryType === "kuryer"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"}`}
                >
                  Kuryer
                  <span className="block text-xs font-normal text-gray-400">30 000 so'm</span>
                </button>
              </div>

              {/* Topshirish punkti */}
              {deliveryType === "punkt" && (
                <div>
                  {selectedPoint ? (
                    <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-xl mb-4">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center shrink-0">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
                          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                          <polyline points="9 22 9 12 15 12 15 22"/>
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">Toshkent sh., {selectedPoint.name}</p>
                        <p className="text-xs text-gray-400 mt-0.5">⏰ {selectedPoint.time}</p>
                      </div>
                      <button
                        onClick={() => setShowPointModal(true)}
                        className="text-xs text-purple-600 hover:underline shrink-0"
                      >O'zgartirish</button>
                    </div>
                  ) : (
                    <div className="mb-4">
                      <div className="flex items-center gap-2 text-red-500 text-sm mb-3">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/>
                          <circle cx="12" cy="10" r="3"/>
                        </svg>
                        Topshirish punkti tanlanmagan
                      </div>
                      <button
                        onClick={() => setShowPointModal(true)}
                        className="w-full border border-gray-200 rounded-xl py-2.5 text-sm text-gray-700 font-medium hover:border-purple-400 hover:text-purple-600 transition"
                      >Tanlash</button>
                    </div>
                  )}
                </div>
              )}

              {/* Kuryer */}
              {deliveryType === "kuryer" && (
                <div>
                  {address ? (
                    <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-xl mb-4">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center shrink-0">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
                          <rect x="1" y="3" width="15" height="13" rx="1"/>
                          <path d="M16 8h4l3 5v3h-7V8z"/>
                          <circle cx="5.5" cy="18.5" r="2.5"/>
                          <circle cx="18.5" cy="18.5" r="2.5"/>
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{address}</p>
                      </div>
                      <button onClick={() => setShowAddressModal(true)} className="text-xs text-purple-600 hover:underline shrink-0">O'zgartirish</button>
                    </div>
                  ) : (
                    <div className="mb-4">
                      <div className="flex items-center gap-2 text-red-500 text-sm mb-3">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="1" y="3" width="15" height="13" rx="1"/>
                          <path d="M16 8h4l3 5v3h-7V8z"/>
                          <circle cx="5.5" cy="18.5" r="2.5"/>
                          <circle cx="18.5" cy="18.5" r="2.5"/>
                        </svg>
                        Yetkazib berish manzili ko'rsatilmagan
                      </div>
                      <button
                        onClick={() => setShowAddressModal(true)}
                        className="w-full border border-gray-200 rounded-xl py-2.5 text-sm text-gray-700 font-medium hover:border-purple-400 hover:text-purple-600 transition"
                      >Ko'rsatish</button>
                    </div>
                  )}

                  {/* Sana tanlash */}
                  <div>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {dates.map((d, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedDate(i)}
                          className={`shrink-0 flex flex-col items-center px-4 py-2.5 rounded-xl text-xs font-medium border transition
                            ${selectedDate === i
                              ? "bg-purple-600 text-white border-purple-600"
                              : "bg-white text-gray-700 border-gray-200 hover:border-purple-300"}`}
                        >
                          <span className="font-semibold">{d.label}</span>
                          <span className="opacity-70">{d.day}</span>
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                      </svg>
                      10:00 - 22:00
                    </div>
                  </div>
                </div>
              )}

              {/* Oluvchi */}
              <div className="border-t border-gray-100 mt-4 pt-4">
                {receiver ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                          <circle cx="12" cy="7" r="4"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{receiver.ism} {receiver.familiya}</p>
                        <p className="text-xs text-gray-400">{receiver.telefon}</p>
                      </div>
                    </div>
                    <button onClick={() => setShowReceiverModal(true)} className="text-xs text-purple-600 hover:underline">O'zgartirish</button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowReceiverModal(true)}
                    className="flex items-center justify-between w-full group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                          <circle cx="12" cy="7" r="4"/>
                        </svg>
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-red-500">Oluvchini qo'shish</p>
                        <p className="text-xs text-gray-400">Siz yoki buyurtma ishoniladigan inson</p>
                      </div>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
                      <path d="M9 18l6-6-6-6"/>
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Yetkazib berish sanasi */}
            {deliveryType === "punkt" && selectedPoint && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-base font-bold text-gray-900">Indinga, 1-aprel</h2>
                  <button className="text-gray-300 hover:text-gray-500">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 8v4M12 16h.01"/>
                    </svg>
                  </button>
                </div>
                {cartItems.map((item) => (
                  <div key={item.uniqueId} className="flex gap-3">
                    <img
                      src={item.img?.[0] || item.image || "https://via.placeholder.com/60"}
                      className="w-14 h-14 rounded-xl object-cover bg-gray-50"
                      alt={item.title}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* To'lov turi */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-base font-bold text-gray-900 mb-4">To'lov turi</h2>
              <div className="space-y-3">
                {paymentOptions.map((opt) => (
                  <button
                    key={opt.id}
                    disabled={opt.disabled}
                    onClick={() => !opt.disabled && setPaymentType(opt.id)}
                    className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border transition
                      ${opt.disabled ? "opacity-40 cursor-not-allowed border-gray-100" : ""}
                      ${paymentType === opt.id && !opt.disabled
                        ? "border-gray-800 bg-white"
                        : !opt.disabled ? "border-gray-100 hover:border-gray-300" : ""}`}
                  >
                    <div className="shrink-0 mt-0.5">{opt.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-gray-800">{opt.title}</span>
                        {opt.badge && (
                          <span className="text-xs font-bold text-white bg-purple-500 rounded-full px-2 py-0.5">
                            {opt.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{opt.desc}</p>
                      {opt.warning && paymentType === opt.id && (
                        <div className="mt-2 flex items-start gap-2 bg-purple-50 rounded-lg p-2.5">
                          <svg className="shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M12 8v4M12 16h.01"/>
                          </svg>
                          <p className="text-xs text-purple-700 leading-relaxed">{opt.warning}</p>
                        </div>
                      )}
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 shrink-0 mt-1 transition
                      ${paymentType === opt.id && !opt.disabled
                        ? "border-gray-800 bg-gray-800"
                        : "border-gray-300"}`}
                    />
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* ── O'ng: Buyurtma summasi ── */}
          <div className="w-72 shrink-0 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Sizning buyurtmangiz</h2>
              <div className="space-y-2.5 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">{cartItems.length} mahsulotlar</span>
                  <span className="text-gray-700 font-medium">{totalPrice.toLocaleString("uz-UZ")} so'm</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">
                    Yetkazib berish{" "}
                    <span className="text-purple-600 text-xs cursor-pointer hover:underline">
                      Qanday bepul qilinadi
                    </span>
                  </span>
                  <span className="text-gray-700 font-medium">{deliveryCost.toLocaleString("uz-UZ")} so'm</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Chegirmalar</span>
                  <span className="text-gray-700 font-medium">-{discount.toLocaleString("uz-UZ")} so'm</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-base font-bold text-gray-900">Jami</span>
                  <span className="text-xl font-bold text-gray-900">{jami.toLocaleString("uz-UZ")} so'm</span>
                </div>
              </div>

              <button
                onClick={() => navigate("/success")}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl text-sm transition"
              >
                Kartadan to'lash
              </button>

              <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                Sotuvchi, hamkorlar va marketpleysning hamma aksiyalari, chegirmalari va dasturlari inobatga olingan
              </p>
            </div>

            {/* Promokod */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-lg font-bold text-gray-900 mb-3">Promokod</h2>
              <button className="w-full flex items-center justify-between py-2 group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
                      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                      <line x1="7" y1="7" x2="7.01" y2="7"/>
                    </svg>
                  </div>
                  <span className="text-sm text-gray-700 font-medium">Promokodni qo'shish</span>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
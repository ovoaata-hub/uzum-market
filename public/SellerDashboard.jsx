import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SellerDashboard() {
  const [seller, setSeller] = useState(null);
  const [store, setStore] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentSeller = localStorage.getItem('currentSeller');
    if (!currentSeller) {
      navigate('/uzum-seller');
      return;
    }
    setSeller(JSON.parse(currentSeller));

    // Do'kon ma'lumotini olish (keyinchalik backenddan)
    const savedStore = localStorage.getItem('currentStore');
    if (savedStore) {
      setStore(JSON.parse(savedStore));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentSeller');
    localStorage.removeItem('currentStore');
    navigate('/uzum-seller');
  };

  if (!seller) {
    return <div className="min-h-screen flex items-center justify-center text-xl">Yuklanmoqda...</div>;
  }

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <div className="w-72 bg-[#1F1F1F] text-white flex flex-col">
        <div className="p-6 border-b border-gray-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-2xl font-bold">U</div>
          <div>
            <div className="font-bold text-xl">uzum</div>
            <div className="text-xs text-gray-400 -mt-1">seller</div>
          </div>
        </div>

        <div className="p-4">
          <div className="bg-[#2A2A2A] rounded-2xl p-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-purple-600 rounded-2xl flex items-center justify-center text-2xl">
                {seller.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-medium">{seller.name}</p>
                <p className="text-xs text-green-400">● Onlayn</p>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-purple-600 text-white rounded-2xl font-medium">
            <span>📦</span> Mahsulotlar
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#2A2A2A] rounded-2xl transition">
            <span>📋</span> Ta'minlashlar
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#2A2A2A] rounded-2xl transition">
            <span>🚚</span> FBS/DBS
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#2A2A2A] rounded-2xl transition">
            <span>📍</span> Yorliqlar
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#2A2A2A] rounded-2xl transition">
            <span>📈</span> Tahlil
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#2A2A2A] rounded-2xl transition">
            <span>💰</span> Hisobot
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#2A2A2A] rounded-2xl transition">
            <span>👤</span> Shaxsiy ma'lumotlar
          </a>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="w-full py-3 text-red-400 hover:bg-red-900/30 rounded-2xl transition flex items-center justify-center gap-2"
          >
            <span>Chiqish</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Bar */}
        <div className="bg-white border-b px-8 py-5 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-semibold">Mening tovarlarim</h1>
            {store && <span className="text-gray-500">• {store.storeName}</span>}
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-300 rounded-2xl hover:bg-gray-50 transition">
              <span>↻</span> Narxlarni yangilash
            </button>
            <button 
              onClick={() => navigate('/add-product')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-2xl font-medium flex items-center gap-2 transition"
            >
              Tovar kartochkasini yaratish
            </button>
          </div>
        </div>

        {/* Main Area */}
        <div className="p-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-10 shadow-sm">
              <h2 className="text-2xl font-bold mb-2">Birinchi tovarning kartochkasini yaratish</h2>
              <p className="text-gray-600 mb-10">
                Tovarlaring kartochkalarini do'konga qo'shing — bitta-bitta yoki qo'lda yaratish yoki fayldan bir nechtasini darhol yuklash mumkin
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Qo'lda yaratish */}
                <div className="border border-gray-200 rounded-3xl p-8 hover:border-purple-300 transition group">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">Boshlash uchun mos keladi</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Qo'lda</h3>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    Endi ish boshlayotgan sotuvchilar va kichik assortimentli do'konlarga mos keladi
                  </p>
                  <button 
                    onClick={() => alert("Tovar qo'shish formasi yaqinda qo'shiladi")}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-2xl font-medium transition"
                  >
                    Qo'lda yaratish
                  </button>
                </div>

                {/* Fayldan yaratish */}
                <div className="border border-gray-200 rounded-3xl p-8 hover:border-purple-300 transition group">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="inline-block bg-purple-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full">Shablon</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Fayldan</h3>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    Shablon ko'p kartochkalarni darhol yaratishga yordam beradi va tajribali sotuvchilarga mos keladi
                  </p>
                  <button 
                    onClick={() => alert("Fayl yuklash funksiyasi yaqinda qo'shiladi")}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-2xl font-medium transition"
                  >
                    Fayldan yaratish
                  </button>
                </div>
              </div>
            </div>

            {/* Pastdagi maslahat */}
            <div className="mt-8 text-center text-gray-500 text-sm">
              Birinchi tovaringizni qo'shgandan keyin do'koningiz faol holatga o'tadi
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
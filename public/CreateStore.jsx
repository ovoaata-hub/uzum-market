import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CreateStore() {
  const [formData, setFormData] = useState({
    storeName: '',
    slug: '',
    shortName: '',
    descriptionUz: '',
    descriptionRu: '',
  });

  const [seller, setSeller] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const API_BASE = 'http://localhost:5000';

  useEffect(() => {
    const currentSeller = localStorage.getItem('currentSeller');
    if (!currentSeller) {
      navigate('/uzum-seller');
      return;
    }
    setSeller(JSON.parse(currentSeller));
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.storeName || !formData.slug || !formData.shortName || !formData.descriptionUz) {
      alert("Majburiy maydonlarni to'ldiring!");
      return;
    }

    setLoading(true);

    try {
      const storeData = {
        sellerId: seller?.id,
        sellerName: seller?.name,
        storeName: formData.storeName,
        slug: formData.slug.toLowerCase(),
        shortName: formData.shortName.toUpperCase(),
        descriptionUz: formData.descriptionUz,
        descriptionRu: formData.descriptionRu || '',
        status: 'pending',           // tasdiqlash jarayonida
        createdAt: new Date().toISOString(),
        productsCount: 0,
        totalSales: 0
      };

      const response = await fetch(`${API_BASE}/stores`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(storeData),
      });

      if (!response.ok) {
        throw new Error('Do\'kon yaratishda xatolik yuz berdi');
      }

      const newStore = await response.json();

      alert(`✅ Do'kon muvaffaqiyatli yaratildi!\nDo'kon nomi: ${newStore.storeName}`);
      
      // Dashboardga o'tkazamiz
      navigate('/seller-dashboard');

    } catch (error) {
      console.error(error);
      alert('Server bilan bog\'lanishda muammo. json-server ishlayotganini tekshiring!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-sm p-10">
          
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-bold">Yangi do'kon yaratish</h1>
              <p className="text-gray-600 mt-1">Do'koningizni sozlang</p>
            </div>
            <button 
              onClick={() => navigate('/seller-dashboard')}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            
            <div>
              <label className="block text-sm font-medium mb-2">
                Do'kon nomi <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="storeName"
                value={formData.storeName}
                onChange={handleChange}
                placeholder="Masalan: SmartTexhnika.uz"
                className="w-full px-5 py-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Do'kon nomi yagona bo'lishi kerak</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Do'kon sahifasi manzili (faqat raqamlar, defis va lotin harflari) <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center bg-gray-100 rounded-2xl px-5">
                <span className="text-gray-500">uzum.uz/</span>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="smarttexhnika"
                  className="flex-1 bg-transparent py-4 focus:outline-none"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Bu sahifa manzili sizning do'koningiz uchun yagona bo'lishi kerak</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Do'konning qisqa nomi (7 ta harf yoki raqamgacha) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="shortName"
                value={formData.shortName}
                onChange={handleChange}
                maxLength={7}
                placeholder="SMTX"
                className="w-full px-5 py-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
              <p className="text-xs text-gray-500 mt-1">SKU uchun ishlatiladi. Faqat KATTA harflar va raqamlar</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Do'kon tavsifi (o'zbek tilida) <span className="text-red-500">*</span>
              </label>
              <textarea
                name="descriptionUz"
                value={formData.descriptionUz}
                onChange={handleChange}
                rows={4}
                maxLength={1000}
                placeholder="Do'koningiz haqida qisqacha ma'lumot..."
                className="w-full px-5 py-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-y"
                required
              />
              <div className="text-right text-xs text-gray-500 mt-1">
                {formData.descriptionUz.length} / 1000
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Do'kon tavsifi (rus tilida) <span className="text-red-500">*</span>
              </label>
              <textarea
                name="descriptionRu"
                value={formData.descriptionRu}
                onChange={handleChange}
                rows={4}
                maxLength={1000}
                placeholder="Краткое описание вашего магазина..."
                className="w-full px-5 py-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-y"
              />
              <div className="text-right text-xs text-gray-500 mt-1">
                {formData.descriptionRu.length} / 1000
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={() => navigate('/seller-dashboard')}
                className="flex-1 py-4 border border-gray-300 rounded-2xl font-medium hover:bg-gray-50 transition"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-4 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-2xl font-semibold transition"
              >
                {loading ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
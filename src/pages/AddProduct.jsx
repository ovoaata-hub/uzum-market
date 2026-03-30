// pages/AddProduct.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  { value: 'kiyim', label: 'Kiyim' },
  { value: 'shoes', label: 'Poyabzallar (Shoes)' },
  { value: 'accessories', label: 'Aksessuarlar' },
  { value: 'home', label: 'Uy-ro‘zg‘or' },
  { value: 'qishkiKolleksiya', label: 'Qishki kolleksiya' },
  { value: 'gozallik', label: 'Go‘zallik' },
  { value: 'kanselyariya', label: 'Kanselyariya' },
  { value: 'products', label: 'Umumiy Mahsulotlar' },
];

export default function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    gender: 'erkaklar uchun',
    season: [],
    age: '',
    sizes: [],
    material: '',
    brend: '',
    color: '',
    price: '',
    oldprice: '',
    img: [''] // bir nechta rasm URL
  });

  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSeasonChange = (season) => {
    setForm(prev => ({
      ...prev,
      season: prev.season.includes(season)
        ? prev.season.filter(s => s !== season)
        : [...prev.season, season]
    }));
  };

  const handleSizeChange = (size) => {
    setForm(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const addImageField = () => {
    setForm(prev => ({ ...prev, img: [...prev.img, ''] }));
  };

  const handleImageChange = (index, value) => {
    const newImg = [...form.img];
    newImg[index] = value;
    setForm(prev => ({ ...prev, img: newImg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCategory) {
      alert("Iltimos, kategoriyani tanlang!");
      return;
    }

    setLoading(true);

    const payload = {
      ...form,
      price: Number(form.price),
      oldprice: form.oldprice ? Number(form.oldprice) : null,
      img: form.img.filter(url => url.trim() !== '')
    };

    const apiUrl = `http://localhost:5000/${selectedCategory}`;

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        alert(`✅ Mahsulot muvaffaqiyatli qo‘shildi!\nKategoriya: ${selectedCategory}`);
        navigate('/seller-dashboard'); // yoki /seller-dashboard/products
      } else {
        alert('Xatolik yuz berdi. JSON-server tekshiring.');
      }
    } catch (error) {
      alert('Server bilan bog‘lanishda xatolik: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow p-10">
      <h1 className="text-4xl font-bold mb-2">Yangi tovar kartochkasini yaratish</h1>
      <p className="text-gray-500 mb-10">Mahsulot ma’lumotlarini to‘ldiring va saqlang</p>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Kategoriya tanlash */}
        <div>
          <label className="block text-sm font-medium mb-2">Kategoriya tanlang *</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:border-[#6B3BFF] outline-none"
          >
            <option value="">Kategoriyani tanlang</option>
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>

        {/* Asosiy ma’lumotlar */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Mahsulot nomi (title)</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:border-[#6B3BFF]"
              placeholder="Erkaklar paltosi"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Brend</label>
            <input
              type="text"
              value={form.brend}
              onChange={(e) => setForm({ ...form, brend: e.target.value })}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:border-[#6B3BFF]"
              placeholder="Zara"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Narx (so‘m)</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:border-[#6B3BFF]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Eski narx (oldprice)</label>
            <input
              type="number"
              value={form.oldprice}
              onChange={(e) => setForm({ ...form, oldprice: e.target.value })}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:border-[#6B3BFF]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Rang</label>
            <input
              type="text"
              value={form.color}
              onChange={(e) => setForm({ ...form, color: e.target.value })}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:border-[#6B3BFF]"
              placeholder="Qora"
            />
          </div>
        </div>

        {/* Material, Gender, Age */}
        <div className="grid grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Material</label>
            <input
              type="text"
              value={form.material}
              onChange={(e) => setForm({ ...form, material: e.target.value })}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:border-[#6B3BFF]"
              placeholder="Jun, Paxta..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Jins</label>
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:border-[#6B3BFF]"
            >
              <option value="erkaklar uchun">Erkaklar uchun</option>
              <option value="ayollar uchun">Ayollar uchun</option>
              <option value="bolalar uchun">Bolalar uchun</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Yosh</label>
            <input
              type="text"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:border-[#6B3BFF]"
              placeholder="30-60 yosh"
            />
          </div>
        </div>

        {/* Rasm URL lari */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="block text-sm font-medium">Rasm URL lari</label>
            <button type="button" onClick={addImageField} className="text-[#6B3BFF] text-sm hover:underline">
              + Yana rasm qo‘shish
            </button>
          </div>
          {form.img.map((url, index) => (
            <input
              key={index}
              type="url"
              value={url}
              onChange={(e) => handleImageChange(index, e.target.value)}
              placeholder={`Rasm ${index + 1} URL`}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 mb-3 focus:border-[#6B3BFF]"
            />
          ))}
        </div>

        {/* Saqlash tugmasi */}
        <div className="pt-6">
          <button
            type="submit"
            disabled={loading || !selectedCategory}
            className="w-full bg-[#6B3BFF] hover:bg-violet-700 disabled:bg-gray-400 text-white py-5 rounded-3xl font-semibold text-lg transition-all"
          >
            {loading ? 'Saqlanmoqda...' : 'Saqlash va DB ga yuborish'}
          </button>
        </div>
      </form>
    </div>
  );
}
import React, { useState } from 'react';

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode);
  const [formData, setFormData] = useState({
    name: '',
    businessType: '',
    phone: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const API_BASE = 'http://localhost:5000';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Ro'yxatdan o'tish
  const handleRegister = async () => {
    const { name, businessType, phone, email, password } = formData;

    if (!name || !businessType || !phone || !email || !password) {
      setError("Barcha maydonlarni to'ldiring!");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          businessType,
          phone,
          email,
          password,
          createdAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) throw new Error('Server xatosi');

      const newUser = await response.json();
      localStorage.setItem('currentSeller', JSON.stringify(newUser));

      alert(`✅ Ro'yxatdan muvaffaqiyatli o'tdingiz, ${name}!`);
      onClose();
      // Yangi do'kon yaratish sahifasiga o'tkazish
      window.location.href = '/dashbboard';
    } catch (err) {
      setError('Server bilan bog‘lanishda muammo. json-server ishlayotganini tekshiring.');
    } finally {
      setLoading(false);
    }
  };

  // Kirish (oldingi versiya saqlangan)
  const handleLogin = async () => {
    const { phone, password } = formData; // login uchun faqat phone va password ishlatamiz
    if (!phone || !password) {
      setError("Telefon va parolni kiriting!");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_BASE}/users`);
      const users = await res.json();

      const user = users.find(u =>
        (u.phone === phone || u.email === phone) && u.password === password
      );

      if (user) {
        localStorage.setItem('currentSeller', JSON.stringify(user));
        alert(`✅ Xush kelibsiz, ${user.name}!`);
        onClose();
        // ... alertdan keyin
        window.location.href = '/dashboard';
      } else {
        setError('Telefon yoki parol noto‘g‘ri.');
      }
    } catch (err) {
      setError('Server bilan bog‘lanishda muammo.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[200]">
      <div className="bg-white rounded-3xl w-full max-w-md mx-4 shadow-2xl overflow-hidden">

        {/* Tabs */}
        <div className="flex border-b">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-5 font-semibold text-lg ${mode === 'login' ? 'text-purple-600 border-b-4 border-purple-600' : 'text-gray-500'}`}
          >
            Kirish
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-5 font-semibold text-lg ${mode === 'register' ? 'text-purple-600 border-b-4 border-purple-600' : 'text-gray-500'}`}
          >
            Ro'yxatdan o'tish
          </button>
        </div>

        <div className="p-8">
          {error && <p className="text-red-500 text-center mb-6">{error}</p>}

          {mode === 'register' ? (
            // ==================== REGISTER FORM (Siz xohlagan dizayn) ====================
            <div>
              <h2 className="text-2xl font-bold mb-1">Akkaunt yaratish</h2>
              <p className="text-gray-600 mb-8 text-sm">
                Bildirishnoma va tasdiqlash kodlari telefon va elektron pochtangizga yuboriladi
              </p>

              <div className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Ism"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700"
                >
                  <option value="">Biznesingizning turi</option>
                  <option value="ytt">Yakka tartibli tadbirkor (YTT)</option>
                  <option value="mchj">Mas'uliyati cheklangan jamiyat (MChJ)</option>
                  <option value="jsh">Jismoniy shaxs</option>
                </select>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Telefon"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Elektron pochta"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Parol"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? '🙈' : '👁'}
                  </button>
                </div>
              </div>

              <button
                onClick={handleRegister}
                disabled={loading}
                className="w-full mt-8 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white py-4 rounded-2xl font-semibold text-lg transition"
              >
                {loading ? 'Yuborilmoqda...' : 'Davom etish'}
              </button>

              <p className="text-center text-xs text-gray-500 mt-6">
                Tugmani bosish orqali siz <span className="text-purple-600">Oferta shartnomasi</span> va
                <span className="text-purple-600"> Maxfiylik siyosati</span> ga rozilik bildirasiz
              </p>
            </div>
          ) : (
            // ==================== LOGIN FORM ====================
            <div>
              <h2 className="text-2xl font-bold mb-6 text-center">Hisobingizga kiring</h2>
              <input
                type="text"
                name="phone"
                placeholder="Telefon yoki Email"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-gray-100 rounded-2xl mb-4"
              />
              <input
                type="password"
                name="password"
                placeholder="Parol"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-gray-100 rounded-2xl mb-6"
              />
              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-2xl font-semibold text-lg"
              >
                {loading ? 'Tekshirilmoqda...' : 'Kirish'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
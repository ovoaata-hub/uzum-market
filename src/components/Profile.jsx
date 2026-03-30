import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000";

export default function Profile() {
  const [form, setForm] = useState({
    familiya: "",
    ism: "",
    otasining_ismi: "",
    tugilgan_sana: "",
    jins: "",
    elektron_pochta: "",
    telefon_raqami: "",
  });

  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null); // { type: 'success'|'error'|'duplicate', text }

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        let userId = localStorage.getItem("userId");

        // userId yo'q bo'lsa, db.json dagi birinchi userni olish
        if (!userId) {
          const allRes = await fetch(`${API_URL}/users`);
          const allUsers = await allRes.json();
          if (allUsers.length > 0) {
            userId = String(allUsers[0].id);
            localStorage.setItem("userId", userId);
          } else {
            setLoading(false);
            return;
          }
        }

        const res = await fetch(`${API_URL}/users/${userId}`);
        if (res.ok) {
          const data = await res.json();
          setCurrentUser(data);
          setForm({
            familiya: data.familiya || "",
            ism: data.ism || "",
            otasining_ismi: data.otasining_ismi || "",
            tugilgan_sana: data.tugilgan_sana || "",
            jins: data.jins || "",
            elektron_pochta: data.elektron_pochta || "",
            telefon_raqami: data.telefon_raqami || "",
          });
        }
      } catch (err) {
        console.error("Ma'lumot yuklashda xatolik:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage(null);
  };

  const handleJins = (val) => {
    setForm((prev) => ({ ...prev, jins: val }));
    setMessage(null);
  };

  const handlePhoneChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
    let f = digits;
    if (digits.length > 2) f = digits.slice(0, 2) + " " + digits.slice(2);
    if (digits.length > 5) f = digits.slice(0, 2) + " " + digits.slice(2, 5) + "-" + digits.slice(5);
    if (digits.length > 7) f = digits.slice(0, 2) + " " + digits.slice(2, 5) + "-" + digits.slice(5, 7) + "-" + digits.slice(7);
    setForm((prev) => ({ ...prev, telefon_raqami: f }));
    setMessage(null);
  };

  const handleSubmit = async () => {
    if (!form.familiya || !form.ism || !form.elektron_pochta || !form.telefon_raqami) {
      setMessage({ type: "error", text: "Majburiy maydonlarni to'ldiring!" });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      const allRes = await fetch(`${API_URL}/users`);
      const allUsers = await allRes.json();

      const duplicate = allUsers.find(
        (u) =>
          String(u.id) !== String(currentUser.id) &&
          (u.elektron_pochta === form.elektron_pochta ||
            u.telefon_raqami === form.telefon_raqami)
      );

      if (duplicate) {
        setMessage({
          type: "duplicate",
          text: "Bu email yoki telefon raqam allaqachon ro'yxatdan o'tgan!",
        });
        setSaving(false);
        return;
      }

      const res = await fetch(`${API_URL}/users/${currentUser.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        const updated = await res.json();
        setCurrentUser(updated);
        setMessage({ type: "success", text: "Ma'lumotlar muvaffaqiyatli saqlandi!" });
      } else {
        setMessage({ type: "error", text: "Saqlashda xatolik yuz berdi!" });
      }
    } catch {
      setMessage({ type: "error", text: "Server bilan bog'lanishda xatolik!" });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userId");
    window.location.href = "/";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
        <div className="w-9 h-9 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-sm text-gray-400">Yuklanmoqda...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center px-4 py-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 w-full max-w-5xl p-10">

        {/* Title */}
        <h2 className="text-xl font-bold text-gray-900 mb-8">Ma'lumotlarim</h2>

        {/* Alert */}
        {message && (
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-6 text-sm font-medium border
              ${message.type === "success" ? "bg-green-50 text-green-800 border-green-200" : ""}
              ${message.type === "error" ? "bg-red-50 text-red-800 border-red-200" : ""}
              ${message.type === "duplicate" ? "bg-yellow-50 text-yellow-800 border-yellow-200" : ""}
            `}
          >
            <span className="text-base">
              {message.type === "success" ? "✓" : message.type === "duplicate" ? "⚠" : "✕"}
            </span>
            {message.text}
          </div>
        )}

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Familiya <span className="text-red-500">*</span>
            </label>
            <input
              name="familiya"
              value={form.familiya}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Ism <span className="text-red-500">*</span>
            </label>
            <input
              name="ism"
              value={form.ism}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">Otasining ismi</label>
            <input
              name="otasining_ismi"
              value={form.otasining_ismi}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">Tug'ilgan sana</label>
            <div className="relative">
              <input
                type="date"
                name="tugilgan_sana"
                value={form.tugilgan_sana}
                onChange={handleChange}
                className="w-full px-4 py-3 pr-10 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition appearance-none"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">Jins</label>
            <div className="flex bg-gray-100 rounded-xl p-1 w-fit gap-1">
              <button
                type="button"
                onClick={() => handleJins("Erkak")}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition
                  ${form.jins === "Erkak"
                    ? "bg-white text-gray-900 shadow-sm font-semibold"
                    : "text-gray-500 hover:text-gray-700"
                  }`}
              >
                Erkak
              </button>
              <button
                type="button"
                onClick={() => handleJins("Ayol")}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition
                  ${form.jins === "Ayol"
                    ? "bg-white text-gray-900 shadow-sm font-semibold"
                    : "text-gray-500 hover:text-gray-700"
                  }`}
              >
                Ayol
              </button>
            </div>
          </div>

          <div />
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Elektron pochta <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="elektron_pochta"
              value={form.elektron_pochta}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Telefon raqami <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition">
              {/* Flag + prefix */}
              <div className="flex items-center gap-2 px-3 py-3 bg-gray-50 border-r border-gray-200 shrink-0">
                <svg width="20" height="14" viewBox="0 0 20 14" className="rounded-sm">
                  <rect width="20" height="4.67" fill="#1EB4E4" />
                  <rect y="4.67" width="20" height="4.67" fill="#fff" />
                  <rect y="9.33" width="20" height="4.67" fill="#3AB54A" />
                  <rect y="4.3" width="20" height="0.37" fill="#E8112D" />
                  <rect y="9" width="20" height="0.37" fill="#E8112D" />
                </svg>
                <span className="text-sm font-semibold text-gray-800">+998</span>
              </div>
              <input
                value={form.telefon_raqami}
                onChange={handlePhoneChange}
                placeholder="90 039-04-62"
                className="flex-1 px-3 py-3 text-sm text-gray-900 bg-white outline-none"
              />
              {form.telefon_raqami && (
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, telefon_raqami: "" }))}
                  className="pr-3 text-gray-400 hover:text-gray-600 transition"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="8" fill="#CBD5E1" />
                    <path d="M5 5l6 6M11 5l-6 6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleLogout}
            className="text-sm font-semibold text-gray-800 underline underline-offset-4 hover:text-gray-600 transition"
          >
            Tizimdan chiqish
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={saving}
            className={`px-8 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition
              ${saving ? "opacity-60 cursor-not-allowed" : ""}`}
          >
            {saving ? "Saqlanmoqda..." : "Saqlash"}
          </button>
        </div>
      </div>

      <style>{`
        input[type="date"]::-webkit-calendar-picker-indicator {
          opacity: 0;
          position: absolute;
          right: 10px;
          width: 24px;
          height: 24px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
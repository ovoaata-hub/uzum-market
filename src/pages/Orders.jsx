// pages/Orders.jsx
export default function Orders() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Buyurtmalar</h1>
        <button 
          onClick={() => alert("Buyurtma olish punktlari boshqaruvi ochildi (pickup points)")}
          className="px-7 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-3xl flex items-center gap-2"
        >
          <i className="fas fa-map-marker-alt"></i> Olish punktlarini boshqarish
        </button>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow">
        <h2 className="text-xl font-semibold mb-6">Faol buyurtmalar (24 soat ichida)</h2>
        <div className="space-y-6">
          {[
            { id: "#ORD-78492", customer: "Malika A.", product: "Qishki kurtka (M)", amount: "1,450,000 so‘m", status: "Yetkazilmoqda", time: "2 soat oldin" },
            { id: "#ORD-78491", customer: "Azizbek R.", product: "Sneakers (42)", amount: "890,000 so‘m", status: "Tayyorlanmoqda", time: "5 soat oldin" },
            { id: "#ORD-78490", customer: "Nigora S.", product: "Sumka + ko‘ylak", amount: "1,120,000 so‘m", status: "Kutilmoqda", time: "Yesterday" },
          ].map((o, i) => (
            <div key={i} className="flex items-center justify-between border-b pb-6 last:border-none">
              <div className="flex-1">
                <p className="font-medium">{o.id} — {o.customer}</p>
                <p className="text-sm text-gray-600">{o.product}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-lg">{o.amount}</p>
                <p className="text-xs text-gray-500">{o.time}</p>
              </div>
              <div className="ml-10">
                <span className="px-6 py-2 bg-blue-100 text-blue-700 rounded-2xl text-sm font-medium">{o.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-gray-500">Hisobni tekshirish • Buyurtmalar nazorati • FBS/DBS holati mavjud</p>
    </div>
  );
}
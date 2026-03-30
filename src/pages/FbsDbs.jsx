// pages/FbsDbs.jsx
export default function FbsDbs() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">FBS / DBS Boshqaruvi</h1>
      <div className="grid grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 shadow">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl">📦</div>
            <div>
              <h3 className="font-semibold text-xl">FBS (Fulfillment by Seller)</h3>
              <p className="text-gray-500">Uzum omborida saqlash</p>
            </div>
          </div>
          <p className="text-6xl font-bold mt-10">2,340</p>
          <p className="text-sm text-gray-500">Mahsulot omborda</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl">🚚</div>
            <div>
              <h3 className="font-semibold text-xl">DBS (Delivered by Seller)</h3>
              <p className="text-gray-500">O‘zingiz yetkazish</p>
            </div>
          </div>
          <p className="text-6xl font-bold mt-10 text-emerald-600">1,890</p>
          <p className="text-sm text-gray-500">O‘zingiz yetkazadigan buyurtmalar</p>
        </div>
      </div>
    </div>
  );
}
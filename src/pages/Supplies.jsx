// pages/Supplies.jsx
export default function Supplies() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Ta’minotlar (Supplies)</h1>
      <div className="bg-white rounded-3xl p-8 shadow">
        <p className="text-lg mb-4">Ta’minotchilar bilan hamkorlik va ombor holati</p>
        <div className="grid grid-cols-3 gap-6 mt-8">
          <div className="border rounded-3xl p-6 text-center">
            <p className="text-4xl font-bold text-[#6B3BFF]">18</p>
            <p className="text-sm text-gray-500 mt-2">Faol ta’minotchi</p>
          </div>
          <div className="border rounded-3xl p-6 text-center">
            <p className="text-4xl font-bold">124</p>
            <p className="text-sm text-gray-500 mt-2">Yetkazilgan partiya</p>
          </div>
          <div className="border rounded-3xl p-6 text-center">
            <p className="text-4xl font-bold text-amber-600">7</p>
            <p className="text-sm text-gray-500 mt-2">Kutilayotgan yetkazma</p>
          </div>
        </div>
      </div>
    </div>
  );
}
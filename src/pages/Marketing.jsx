// pages/Marketing.jsx
import { useState } from 'react';

export default function Marketing() {
  const [activeTab, setActiveTab] = useState('campaigns');

  const campaigns = [
    {
      id: 1,
      title: "Qishki kolleksiya chegirmasi",
      type: "Chegirma",
      discount: "30%",
      status: "Faol",
      reach: "12,450",
      clicks: "3,240",
      budget: "4,500,000 so‘m",
      endDate: "2026-04-15"
    },
    {
      id: 2,
      title: "Go‘zallik mahsulotlari uchun aksiya",
      type: "Promokod",
      discount: "Promo: BEAUTY25",
      status: "Faol",
      reach: "8,920",
      clicks: "1,890",
      budget: "2,800,000 so‘m",
      endDate: "2026-04-10"
    },
    {
      id: 3,
      title: "Bepul yetkazib berish",
      type: "Yetkazib berish",
      discount: "Bepul",
      status: "Tugagan",
      reach: "25,670",
      clicks: "5,120",
      budget: "1,200,000 so‘m",
      endDate: "2026-03-20"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Marketing</h1>
          <p className="text-gray-500 mt-2">Reklama kampaniyalari, promokodlar va targ‘ibot vositalari</p>
        </div>
        <button className="bg-[#6B3BFF] hover:bg-violet-700 text-white px-8 py-4 rounded-3xl font-medium flex items-center gap-3 transition-all">
          <span>Yangi kampaniya yaratish</span>
          <span className="text-xl">+</span>
        </button>
      </div>

      {/* Statistikalar kartalari */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow">
          <div className="text-sm text-gray-500">Joriy oy sarfi</div>
          <div className="text-4xl font-bold mt-3">18,4 mln so‘m</div>
          <div className="text-green-500 text-sm mt-4">↑ 12% o‘tgan oyga nisbatan</div>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow">
          <div className="text-sm text-gray-500">Faol kampaniyalar</div>
          <div className="text-4xl font-bold mt-3">7</div>
          <div className="text-gray-500 text-sm mt-4">3 ta tugash arafasida</div>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow">
          <div className="text-sm text-gray-500">Umumiy kliklar</div>
          <div className="text-4xl font-bold mt-3">47,890</div>
          <div className="text-green-500 text-sm mt-4">↑ 8% bu oy</div>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow">
          <div className="text-sm text-gray-500">Konversiya</div>
          <div className="text-4xl font-bold mt-3">3.8%</div>
          <div className="text-amber-500 text-sm mt-4">↓ 0.4%</div>
        </div>
      </div>

      {/* Tablar */}
      <div className="flex border-b border-gray-200">
        {[
          { id: 'campaigns', label: 'Kampaniyalar' },
          { id: 'promocodes', label: 'Promokodlar' },
          { id: 'banners', label: 'Bannerlar' },
          { id: 'budget', label: 'Byudjet' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-8 py-4 font-medium text-sm border-b-2 transition-all ${
              activeTab === tab.id 
                ? 'border-[#6B3BFF] text-[#6B3BFF]' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Kampaniyalar jadvali */}
      {activeTab === 'campaigns' && (
        <div className="bg-white rounded-3xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-5 px-8 font-medium">Kampaniya nomi</th>
                <th className="text-left py-5 px-8 font-medium">Turi</th>
                <th className="text-left py-5 px-8 font-medium">Chegirma / Promokod</th>
                <th className="text-center py-5 px-8 font-medium">Holati</th>
                <th className="text-center py-5 px-8 font-medium">Ko‘rishlar</th>
                <th className="text-center py-5 px-8 font-medium">Kliklar</th>
                <th className="text-right py-5 px-8 font-medium">Byudjet</th>
                <th className="text-right py-5 px-8 font-medium">Tugash sanasi</th>
                <th className="w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {campaigns.map(campaign => (
                <tr key={campaign.id} className="hover:bg-gray-50 transition">
                  <td className="py-6 px-8 font-medium">{campaign.title}</td>
                  <td className="py-6 px-8 text-gray-600">{campaign.type}</td>
                  <td className="py-6 px-8 font-medium text-violet-600">{campaign.discount}</td>
                  <td className="py-6 px-8">
                    <span className={`px-5 py-1.5 rounded-2xl text-xs font-medium ${
                      campaign.status === 'Faol' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="py-6 px-8 text-center">{campaign.reach}</td>
                  <td className="py-6 px-8 text-center font-medium">{campaign.clicks}</td>
                  <td className="py-6 px-8 text-right font-semibold">{campaign.budget}</td>
                  <td className="py-6 px-8 text-right text-gray-500">{campaign.endDate}</td>
                  <td className="py-6 px-8 text-gray-400 hover:text-gray-600 cursor-pointer">•••</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Promokodlar bo'limi (misol) */}
      {activeTab === 'promocodes' && (
        <div className="bg-white rounded-3xl p-10 text-center">
          <div className="text-6xl mb-6">🎟️</div>
          <h3 className="text-2xl font-semibold mb-3">Promokodlar boshqaruvi</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Yangi promokod yaratish, muddatini belgilash va foydalanish statistikasini ko‘rish mumkin
          </p>
          <button className="mt-8 bg-[#6B3BFF] text-white px-10 py-4 rounded-3xl">
            Yangi promokod yaratish
          </button>
        </div>
      )}

      {/* Boshqa tablar uchun placeholder */}
      {(activeTab === 'banners' || activeTab === 'budget') && (
        <div className="bg-white rounded-3xl p-16 text-center">
          <div className="text-7xl mb-8 opacity-30">📊</div>
          <h3 className="text-2xl font-medium">Bu bo‘lim tez orada to‘liq ishga tushadi</h3>
          <p className="text-gray-500 mt-4">Bannerlar va byudjet boshqaruvi qo‘shilmoqda...</p>
        </div>
      )}
    </div>
  );
}
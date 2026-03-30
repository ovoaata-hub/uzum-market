// components/SellerDashboardLayout.jsx
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useState } from 'react';

export default function SellerDashboardLayout() {
  const [showProductModal, setShowProductModal] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      
      {/* Chap Sidebar - Uzum uslubida */}
      <Sidebar />

      {/* Asosiy qism */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Yuqori Header */}
        

        {/* Kontent */}
        <main className="flex-1 overflow-auto p-8 bg-gray-50">
          <div className="max-w-[1500px] mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mahsulot qo'shish modal */}
     
    </div>
  );
}
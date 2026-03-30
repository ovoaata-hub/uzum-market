// src/components/Layout.jsx
import React, { useState } from "react"; // ✅ react dan useState import qilindi
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer"

export default function Layout() {
  const [search, setSearch] = useState("");  // ✅ useState ishlatiladi
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Header
        search={search}
        setSearch={setSearch}
        open={open}
        setOpen={setOpen}
      />
      <main className="min-h-screen bg-gray-50">
        <Outlet />
      </main>
      <Footer/>
    </div>
  );
}
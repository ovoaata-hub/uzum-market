import React from "react";

import { ImageOff, RefreshCcw } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";


export default function ErrorPage() {



    const [open, setOpen] = useState(false);

    return (

        <div className="container">

            <div className="min-h-screen flex flex-col  bg-white">
                {/* Header */}
        






                {/* Content */}
                <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
                    <div className="mb-6">
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/7486/7486747.png"
                            alt="Error"
                            className="w-40 mx-auto"
                        />
                    </div>
                    <h1 className="text-2xl font-semibold mb-2">Malumot topilmadi</h1>
                    <p className="text-gray-500 max-w-md mb-6">
                        Internetga ulanishda xatolik yuz berdi <br />
                        <Link to="/">Bosh sahifaga qaytish</Link>
                    </p>
                    <button className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl transition">
                        <RefreshCcw size={18} />
                        Qaytadan yuklash
                    </button>
                </main>

            
            </div>
        </div>
    );
}

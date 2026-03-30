import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function UyRozgor() {
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [filters, setFilters] = useState({
        brend: "",
        colors: [],
        priceRange: [0, 5000000],
    });

    // ================== FETCH MAHSULOT ==================
    
    useEffect(() => {
        axios
            .get("http://localhost:5000/home") // db.json da home kategoriyasi
            .then(res => setProducts(res.data))
            .catch(err => console.error("UyRozgor fetch error:", err));
    }, []);

    // ================== FILTER ==================
    const filteredProducts = products.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
        const matchesBrend = filters.brend === "" || p.brend === filters.brend;
        const matchesColor =
            filters.colors.length === 0 ||
            filters.colors.some(c => p.color.includes(c));
        const matchesPrice =
            p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1];

        return matchesSearch && matchesBrend && matchesColor && matchesPrice;
    });

    // ================== CART ==================
    const handleAddToCart = (product, e) => {
        e.stopPropagation();
        addToCart({
            ...product,
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.img?.[0] || product.image || "",
        }, "uyrozgor");
    };

    // ================== UI ==================
    const colors = [...new Set(products.flatMap(p => p.color || []))];
    const brands = [...new Set(products.map(p => p.brend || ""))];

    return (
        <div className="min-h-screen bg-gray-50">
            <h1 className="text-3xl font-bold text-center mt-12 mb-8">
                Uy-ro‘zg‘or buyumlari
            </h1>

            <div className="container mx-auto px-4 flex gap-8">
                {/* SIDEBAR FILTER */}
                <aside className="w-64 bg-white rounded-2xl shadow p-6 h-fit sticky top-10">
                    <h3 className="font-bold mb-4">Narx</h3>
                    <input
                        type="range"
                        min="0"
                        max="5000000"
                        step="10000"
                        value={filters.priceRange[1]}
                        onChange={e => setFilters(prev => ({ ...prev, priceRange: [0, +e.target.value] }))}
                        className="w-full accent-purple-600"
                    />
                    <p className="text-sm mt-2">{filters.priceRange[1].toLocaleString()} so‘m gacha</p>

                    <h3 className="font-bold mt-6 mb-2">Rang</h3>
                    {colors.map(c => (
                        <label key={c} className="flex gap-2 mb-1 cursor-pointer">
                            <input
                                type="checkbox"
                                onChange={() =>
                                    setFilters(prev => ({
                                        ...prev,
                                        colors: prev.colors.includes(c)
                                            ? prev.colors.filter(x => x !== c)
                                            : [...prev.colors, c],
                                    }))
                                }
                            />
                            {c}
                        </label>
                    ))}

                    <h3 className="font-bold mt-6 mb-2">Brend</h3>
                    {brands.map(b => (
                        <label key={b} className="flex gap-2 mb-1 cursor-pointer">
                            <input
                                type="checkbox"
                                onChange={() =>
                                    setFilters(prev => ({
                                        ...prev,
                                        brend: prev.brend === b ? "" : b,
                                    }))
                                }
                                checked={filters.brend === b}
                            />
                            {b}
                        </label>
                    ))}

                    <button
                        onClick={() =>
                            setFilters({
                                brend: "",
                                colors: [],
                                priceRange: [0, 5000000],
                            })
                        }
                        className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition font-medium mt-6"
                    >
                        Barcha filterlarni tozalash
                    </button>
                </aside>

                {/* MAHSULOTLAR GRID */}
                <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProducts.length === 0 ? (
                        <p className="col-span-full text-center text-gray-500 text-xl mt-10">
                            Mahsulot topilmadi 😔
                        </p>
                    ) : (
                        filteredProducts.map(p => (
                            <div
                                key={p.id}
                                onClick={() => navigate(`/product/uyrozgor/${p.id}`)}
                                className="bg-white rounded-2xl shadow hover:shadow-xl cursor-pointer flex flex-col overflow-hidden"
                            >
                                <div className="bg-gray-50 p-4 flex justify-center">
                                    <img
                                        src={p.img?.[0] || p.image || ""}
                                        alt={p.title}
                                        className="h-48 object-contain"
                                    />
                                </div>

                                <div className="p-4 flex flex-col flex-1">
                                    <h3 className="font-semibold line-clamp-2 mb-2">{p.title}</h3>
                                    <p className="text-purple-600 font-bold mb-2">{p.price.toLocaleString()} so‘m</p>
                                    <button
                                        onClick={(e) => handleAddToCart(p, e)}
                                        className="mt-auto bg-purple-600 text-white py-2 rounded-xl hover:bg-purple-700 transition"
                                    >
                                        Savatga qo‘shish
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

        </div>
    );
}

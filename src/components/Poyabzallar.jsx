import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Shoes() {
    const [shoes, setShoes] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [filters, setFilters] = useState({ brand: [], type: [], gender: [], size: [], color: [], inStock: false });
    const [brands, setBrands] = useState([]);
    const [types, setTypes] = useState([]);
    const [genders, setGenders] = useState([]);
    const [sizes, setSizes] = useState([]);
    const [colors, setColors] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const { addToCart } = useCart();

    useEffect(() => {
        fetch("http://localhost:5000/shoes")
            .then(res => res.json())
            .then(data => {
                setShoes(data);
                setFilteredProducts(data);
                setBrands([...new Set(data.map(d => d.brand))]);
                setTypes([...new Set(data.map(d => d.type))]);
                setGenders([...new Set(data.map(d => d.gender))]);
                setColors([...new Set(data.map(d => d.color))]);
                setSizes([...new Set(data.flatMap(d => d.size))]);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        let filtered = shoes;
        if (filters.brand.length) filtered = filtered.filter(s => filters.brand.includes(s.brand));
        if (filters.type.length) filtered = filtered.filter(s => filters.type.includes(s.type));
        if (filters.gender.length) filtered = filtered.filter(s => filters.gender.includes(s.gender));
        if (filters.size.length) filtered = filtered.filter(s => s.size.some(sz => filters.size.includes(sz)));
        if (filters.color.length) filtered = filtered.filter(s => filters.color.includes(s.color));
        if (filters.inStock) filtered = filtered.filter(s => s.inStock);
        setFilteredProducts(filtered);
    }, [filters, shoes]);

    const handleCheckboxChange = (category, value) => {
        setFilters(prev => {
            const arr = prev[category];
            return { ...prev, [category]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value] };
        });
    };

    const handleAddToCart = (product, e) => {
        e.stopPropagation();
        addToCart(product, "shoes");
    };

    if (loading) return <p className="text-center mt-10 text-xl">Yuklanmoqda...</p>;

    return (
        <div className="container p-6 flex gap-6">
            <aside className="w-64 bg-white p-4 rounded-2xl max-h-[80vh] sticky top-10">
                <h2 className="text-xl font-bold mb-4">Filterlar</h2>
                {/* Brand */}
                <div className="mb-4">
                    <p className="font-semibold mb-2">Brand</p>
                    {brands.map(b => (
                        <label key={b} className="flex items-center gap-2 mb-1">
                            <input type="checkbox" checked={filters.brand.includes(b)} onChange={() => handleCheckboxChange("brand", b)} />
                            {b}
                        </label>
                    ))}
                </div>
                {/* Type */}
                <div className="mb-4">
                    <p className="font-semibold mb-2">Type</p>
                    {types.map(t => (
                        <label key={t} className="flex items-center gap-2 mb-1">
                            <input type="checkbox" checked={filters.type.includes(t)} onChange={() => handleCheckboxChange("type", t)} />
                            {t}
                        </label>
                    ))}
                </div>
                {/* Gender */}
                <div className="mb-4">
                    <p className="font-semibold mb-2">Gender</p>
                    {genders.map(g => (
                        <label key={g} className="flex items-center gap-2 mb-1">
                            <input type="checkbox" checked={filters.gender.includes(g)} onChange={() => handleCheckboxChange("gender", g)} />
                            {g}
                        </label>
                    ))}
                </div>
                {/* Size */}
                <div className="mb-4">
                    <p className="font-semibold mb-2">Size</p>
                    <div className="grid grid-cols-3 gap-2">
                        {sizes.map(sz => (
                            <label key={sz} className="flex items-center gap-1 border rounded p-1 justify-center text-sm cursor-pointer hover:bg-purple-100">
                                <input type="checkbox" checked={filters.size.includes(sz)} onChange={() => handleCheckboxChange("size", sz)} />
                                {sz}
                            </label>
                        ))}
                    </div>
                </div>
                {/* Color */}
                <div className="mb-4">
                    <p className="font-semibold mb-2">Color</p>
                    <div className="grid grid-cols-2 gap-2">
                        {colors.map(c => (
                            <label key={c} className="flex items-center gap-1 border rounded p-1 justify-center text-sm cursor-pointer hover:bg-purple-100">
                                <input type="checkbox" checked={filters.color.includes(c)} onChange={() => handleCheckboxChange("color", c)} />
                                {c}
                            </label>
                        ))}
                    </div>
                </div>
            </aside>

            <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-12">
                {filteredProducts.length === 0 ? (
                    <p className="col-span-full text-center text-gray-500 text-xl mt-10">Mahsulot topilmadi 😔</p>
                ) : (
                    filteredProducts.map(p => (
                        <div key={p.id} onClick={() => navigate(`/product/shoes/${p.id}`)}
                            className="bg-white rounded-2xl shadow hover:shadow-xl cursor-pointer flex flex-col">
                            <div className="bg-gray-50 p-6 flex justify-center">
                                <img src={p.image} alt={p.name} className="h-60 object-contain" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="font-semibold text-lg line-clamp-2 mb-3">{p.name}</h3>
                                <p className="text-purple-600 font-bold text-xl mb-2">{p.price.toLocaleString()} so‘m</p>
                                <p className="text-gray-500 text-sm mb-2">{p.color} | {p.size.join(", ")}</p>
                                <button onClick={(e) => handleAddToCart(p, e)} className="mt-auto bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition font-semibold" disabled={!p.inStock}>
                                    {p.inStock ? "Savatga qo‘shish" : "Sotuvda yo‘q"}
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

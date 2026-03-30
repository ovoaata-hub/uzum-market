// pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { Link, } from 'react-router-dom';

const endpoints = [

    'http://localhost:5000/shoes',

];

export default function Dashboard() {
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Barcha endpointlardan ma'lumot yuklash
    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true);
            setError(null);
            let combined = [];

            for (const url of endpoints) {
                try {
                    const res = await fetch(url);
                    if (res.ok) {
                        const data = await res.json();
                        // Agar massiv bo'lsa, qo'shamiz
                        if (Array.isArray(data)) {
                            // Har bir mahsulotga kategoriya qo'shamiz (qaysi endpointdan kelganini bilish uchun)
                            const withCategory = data.map(item => ({
                                ...item,
                                category: url.split('/').pop(), // masalan: "kiyim", "shoes"
                                source: url
                            }));
                            combined = [...combined, ...withCategory];
                        }
                    }
                } catch (err) {
                    console.log(`${url} dan ma'lumot olinmadi`);
                }
            }

            setAllProducts(combined);
            setLoading(false);

            if (combined.length === 0) {
                setError("Hech qanday endpointdan ma'lumot topilmadi. JSON-server ni tekshiring.");
            }
        };

        fetchAllData();
    }, []);

    // Qidiruv filtri
    const filteredProducts = allProducts.filter(p =>
        (p.name || p.title || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className="text-center py-20 text-lg">Barcha kategoriyalardan mahsulotlar yuklanmoqda...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-[1400px] mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold">Mening tovarlarim</h1>
                        <p className="text-gray-500">Jami yuklangan: {allProducts.length} ta mahsulot</p>
                    </div>
                    <Link to="/seller-dashboard/add-product">
                    
                    <button
                        onClick={() => navigate('/seller-dashboard/add-product')}
                        className="bg-[#6B3BFF] text-white px-6 py-3 rounded-2xl font-medium hover:bg-violet-700"
                    >
                        Tovar kartochkasini yaratish
                    </button>
                    </Link>

                </div>

                {/* Qidiruv */}
                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Mahsulot nomi bo‘yicha qidirish..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full max-w-lg bg-white border border-gray-300 px-6 py-4 rounded-3xl focus:outline-none focus:border-[#6B3BFF]"
                    />
                </div>

                {/* Jadval */}
                <div className="bg-white rounded-3xl overflow-hidden shadow">
                    {filteredProducts.length > 0 ? (
                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="text-left py-5 px-6">Tovar</th>
                                    <th className="text-left py-5 px-6">Narx</th>
                                    <th className="text-left py-5 px-6">Kategoriya</th>
                                    <th className="text-center py-5 px-6">FBS qoldiq</th>
                                    <th className="text-center py-5 px-6">Holati</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {filteredProducts.map((p, index) => (
                                    <tr key={index} className="hover:bg-gray-50">
                                        <td className="py-5 px-6">
                                            <div className="flex items-center gap-4">
                                                <img
                                                    src={p.image || "https://picsum.photos/60/60"}
                                                    alt={p.name || p.title}
                                                    className="w-12 h-12 rounded-xl object-cover"
                                                />
                                                <div>
                                                    <p className="font-medium">{p.name || p.title}</p>
                                                    <p className="text-xs text-gray-500">ID: {p.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-5 px-6 font-semibold">
                                            {p.price ? `${Number(p.price).toLocaleString()} so‘m` : '—'}
                                        </td>
                                        <td className="py-5 px-6 text-sm text-gray-600 capitalize">
                                            {p.category || 'Umumiy'}
                                        </td>
                                        <td className="py-5 px-6 text-center font-medium text-[#6B3BFF]">
                                            {p.stock || Math.floor(Math.random() * 50) + 10}
                                        </td>
                                        <td className="py-5 px-6">
                                            <span className="bg-green-100 text-green-700 px-4 py-1 rounded-2xl text-xs">
                                                Sotuvda
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="py-20 text-center text-gray-500">
                            Hech qanday mahsulot topilmadi.<br />
                            JSON-server da yuqoridagi endpointlarda ma'lumot borligini tekshiring.
                        </div>
                    )}
                </div>

                <div className="mt-6 text-xs text-gray-400 text-center">
                    Yuklangan endpointlar: products, kiyim, shoes, accessories, home, qishkiKolleksiya, gozallik, kanselyariya
                </div>
            </div>
        </div>
    );
}
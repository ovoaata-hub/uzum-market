import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

// ================= SCROLL TO TOP =================
const ScrollToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-5 w-12 h-12 bg-purple-600 text-white text-2xl rounded-full shadow-lg hover:bg-purple-700 z-50"
    >
      ↑
    </button>
  );
};

export default function Accessories() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // Slider va checkbox filterlar uchun state
  const [priceRange, setPriceRange] = useState([0, 15000000]);
  const colors = ["Qora", "Oq", "Qizil", "Moviy"];
  const [selectedColors, setSelectedColors] = useState([]);
  const brands = ["Nike", "Adidas", "Puma"];
  const [selectedBrands, setSelectedBrands] = useState([]);

  const [filters, setFilters] = useState({
    type: "",
    gender: "",
    age: "",
    material: "",
    season: [],
  });

  // ========== FETCH MAHSULOTLAR ==========
  useEffect(() => {
    axios
      .get("http://localhost:5000/accessories")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Ma'lumot yuklashda xato:", err));
  }, []);

  // ========== FILTER + SEARCH ==========
  const filteredProducts = products.filter((p) => {
    return (
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (filters.type === "" || p.type === filters.type) &&
      (filters.gender === "" || p.gender === filters.gender) &&
      (filters.age === "" || p.age === filters.age) &&
      (filters.material === "" || p.material === filters.material) &&
      (filters.season.length === 0 || filters.season.some((s) => p.season.includes(s))) &&
      (selectedColors.length === 0 || selectedColors.some(c => p.color.includes(c))) &&
      (selectedBrands.length === 0 || selectedBrands.includes(p.brend)) &&
      p.price <= priceRange[1]
    );
  });

  // ========== SAVATGA QO'SHISH ==========
  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    addToCart(product, "accessories");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-center mt-12 mb-8">Aksessuarlar</h1>

      <div className="container mx-auto px-4 flex gap-8">
        {/* ================= SIDEBAR FILTER ================= */}
        <aside className="w-64 bg-white rounded-2xl  p-6 h-fit sticky top-10">
          {/* Narx slider */}
          <h3 className="font-bold mb-4">Narx</h3>
          <input
            type="range"
            min="0"
            max="400000"
            step="10000"
            value={priceRange[1]}
            onChange={e => setPriceRange([0, +e.target.value])}
            className="w-full accent-purple-600"
          />
          <p className="text-sm mt-2">{priceRange[1].toLocaleString()} so‘m gacha</p>

          {/* Rang */}
          <h3 className="font-bold mt-6 mb-2">Rang</h3>
          {colors.map(c => (
            <label key={c} className="flex gap-2 items-center mb-1 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedColors.includes(c)}
                onChange={() =>
                  setSelectedColors(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])
                }
              />
              {c}
            </label>
          ))}

          {/* Brend */}
          <h3 className="font-bold mt-6 mb-2">Brend</h3>
          {brands.map(b => (
            <label key={b} className="flex gap-2 items-center mb-1 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(b)}
                onChange={() =>
                  setSelectedBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b])
                }
              />
              {b}
            </label>
          ))}
        </aside>

        {/* ================= MAHSULOTLAR ================= */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.length === 0 ? (
            <p className="col-span-full text-center text-gray-500 text-xl mt-10">
              Mahsulot topilmadi 😔
            </p>
          ) : (
            filteredProducts.map(product => (
              <div
                key={product.id}
                onClick={() => navigate(`/product/accessories/${product.id}`)}
                className="bg-white rounded-2xl shadow hover:shadow-xl transition-all cursor-pointer overflow-hidden flex flex-col"
              >
                <div className="bg-gray-50 p-6 flex justify-center">
                  <img src={product.img[0]} alt={product.title} className="h-60 rounded-xl object-contain" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-semibold text-lg line-clamp-2 mb-3">{product.title}</h3>
                  <p className="text-purple-600 font-bold text-xl mb-2">{product.price.toLocaleString()} so‘m</p>
                  <p className="text-yellow-500 font-medium mb-4">⭐ {product.rating}</p>
                  <button
                    onClick={(e) => handleAddToCart(product, e)}
                    className="mt-auto bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition font-semibold"
                  >
                    Savatga qo‘shish
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <ScrollToTop />
    </div>
  );
}
